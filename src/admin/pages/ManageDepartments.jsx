import { useEffect, useState,useContext } from "react";
import { Search, Building2, Trash } from "lucide-react";
import { fetchDepartments, addDepartment, deleteDepartment } from "../../api/department";
import alertContext from "../../context/AlertContext";
const ManageDepartments = () => {
    const { setAlertOptions } = useContext(alertContext);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [departmentName, setDepartmentName] = useState("");
  const [loading, setLoading] = useState(false);

  const loadDepartments = async () => {
    try {
      const res = await fetchDepartments();
      setDepartments(Array.isArray(res) ? res : []);
    } catch (error) {
      console.log(error);
      setDepartments([]);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const filteredDepartments = departments.filter((department) => {
    const name = department?.depName || department?.name || department?.departmentName || "";
    return name.toLowerCase().includes(search.toLowerCase());
  });

  const handleAddDepartment = async () => {
    if (!departmentName.trim()) return;

    try {
      setLoading(true);
      await addDepartment({ depName: departmentName.trim() });
      setDepartmentName("");
      setIsModalOpen(false);
      await loadDepartments();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDepartment = async (departmentId) => {
    try {
      await deleteDepartment(departmentId);
      setDepartments((prev) => prev.filter((department) => department._id !== departmentId));
    } catch (error) {
      setAlertOptions({
        msg: error.msg || "Failed to delete department.",
        type: "error",
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f4f8fd]">
      <div className="flex-1 p-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Manage Departments</h1>
            <p className="text-slate-600">View and search all departments in the system.</p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#0b1f3a] px-5 py-3 font-medium text-white transition hover:bg-[#112d4d]"
          >
            <Building2 size={18} />
            Add Department
          </button>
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
                <th className="p-4">Actions</th>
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
                      <td className="p-4">
                        <button
                          onClick={() => handleDeleteDepartment(department._id)}
                          className="flex items-center gap-2 rounded-lg bg-red-100 px-3 py-1 text-sm font-medium text-red-600 transition hover:bg-red-200"
                        >
                          <Trash size={16} />
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-slate-500">
                    No departments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">Add Department</h2>

            <input
              type="text"
              placeholder="Department name"
              className="mb-4 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-[#0b1f3a] focus:bg-white"
              value={departmentName}
              onChange={(e) => setDepartmentName(e.target.value)}
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 font-medium text-slate-600 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={handleAddDepartment}
                disabled={loading || !departmentName.trim()}
                className="rounded-xl bg-[#0b1f3a] px-4 py-2.5 font-medium text-white transition hover:bg-[#112d4d] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating..." : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageDepartments;