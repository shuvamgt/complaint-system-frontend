import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { fetchDepartments } from "../../api/department";

const ManageDepartments = () => {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const res = await fetchDepartments();
        setDepartments(Array.isArray(res) ? res : []);
      } catch (error) {
        console.log(error);
        setDepartments([]);
      }
    };

    loadDepartments();
  }, []);

  const filteredDepartments = departments.filter((department) => {
    const name = department?.depName || department?.name || department?.departmentName || "";
    return name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="flex min-h-screen bg-[#f4f8fd]">
      <div className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800">Manage Departments</h1>
          <p className="text-slate-600">View and search all departments in the system.</p>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-4 shadow-md shadow-slate-200/60">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 w-full md:w-1/2">
            <Search size={18} className="text-slate-500" />
            <input
              type="text"
              placeholder="Search department..."
              className="w-full border-0 bg-transparent outline-none text-slate-700"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg shadow-slate-200/60">
          <table className="w-full text-left">
            <thead className="bg-[#0b1f3a] text-white">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">Department Name</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredDepartments.length > 0 ? (
                filteredDepartments.map((department, index) => {
                  const name = department?.depName || department?.name || department?.departmentName || "Unnamed Department";

                  return (
                    <tr key={department?._id || index} className="border-b border-slate-200 transition hover:bg-slate-50">
                      <td className="p-4 text-slate-700">{index + 1}</td>
                      <td className="p-4 font-medium text-slate-800">{name}</td>
                      <td className="p-4">
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                          Active
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="3" className="p-6 text-center text-slate-500">
                    No departments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageDepartments;