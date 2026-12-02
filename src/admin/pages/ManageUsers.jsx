import { useEffect, useState, useContext } from "react";
import { Search, Filter, UserPlus, Building2, Trash } from "lucide-react";
import userContext from "../../context/UserContext";
import { fetchAllUsers, deleteUserById, createUserByAdmin } from "../../api/admin";
import alertContext from "../../context/AlertContext";
import AssignDepartment from "../components/AssignDepartment";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assignUser, setAssignUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Student",
  });

  const userState = useContext(userContext);
  const { setAlertOptions } = useContext(alertContext);

  const fetchUsers = async () => {
    try {
      const res = await fetchAllUsers();
      setUsers(res || []);
    } catch (error) {
      console.log(error);
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateUser = async () => {
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim() || !formData.password) {
      setAlertOptions({ msg: "Please fill in all required fields.", type: "error" });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setAlertOptions({ msg: "Passwords do not match.", type: "error" });
      return;
    }

    try {
      setLoading(true);
      await createUserByAdmin(formData);
      setAlertOptions({ msg: "User created successfully.", type: "success" });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "Student",
      });
      setIsModalOpen(false);
      await fetchUsers();
    } catch (error) {
      setAlertOptions({ msg: error?.msg || "Failed to create user.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    if (userId === userState.user.userId) {
      setAlertOptions({
        msg: "You cannot delete your own account.",
        type: "error",
      });
      return;
    }

    try {
      await deleteUserById(userId);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      setAlertOptions({
        msg: "User deleted successfully.",
        type: "success",
      });
    } catch (error) {
      console.log(error);
      setAlertOptions({
        msg: error.msg || "Failed to delete user.",
        type: "error",
      });
    }
  };

  const handleDepartmentAssigned = (userId, deptId) => {
    setUsers((prev) =>
      prev.map((singleUser) =>
        singleUser._id === userId ? { ...singleUser, deptId } : singleUser
      )
    );
  };

  const filteredUsers = users?.filter((singleUser) => {
    const matchesSearch =
      (singleUser.firstname || "").toLowerCase().includes(search.toLowerCase()) ||
      (singleUser.lastname || "").toLowerCase().includes(search.toLowerCase()) ||
      (singleUser.email || "").toLowerCase().includes(search.toLowerCase());

    if (userState.user.role !== "Super Admin" && singleUser.role === "Super Admin") {
      return false;
    }

    const matchesRole = roleFilter === "All" || singleUser.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="flex min-h-screen bg-[#f4f8fd]">
      <div className="flex-1 p-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Manage Users</h1>
            <p className="text-slate-600">View and manage all system users (Admin, Staff, Students)</p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#0b1f3a] px-5 py-3 font-medium text-white transition hover:bg-[#112d4d]"
          >
            <UserPlus size={18} />
            Add User
          </button>
        </div>

        <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-md shadow-slate-200/60 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 w-full md:w-1/2">
            <Search size={18} className="text-slate-500" />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="w-full border-0 bg-transparent outline-none text-slate-700"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
            <Filter size={18} className="text-slate-500" />
            <select
              className="bg-transparent outline-none text-slate-700"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Staff">Staff</option>
              <option value="Student">Student</option>
            </select>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg shadow-slate-200/60">
          <table className="w-full text-left">
            <thead className="bg-[#0b1f3a] text-white">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">Full Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers?.length > 0 ? (
                filteredUsers?.map((user, index) => (
                  <tr key={user._id} className="border-b border-slate-200 transition hover:bg-slate-50">
                    <td className="p-4 text-slate-700">{index + 1}</td>
                    <td className="p-4 font-medium text-slate-800">
                      {user.firstname} {user.lastname}
                    </td>
                    <td className="p-4 text-slate-700">{user.email}</td>
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          user.role === "Admin"
                            ? "bg-purple-100 text-purple-700"
                            : user.role === "Staff"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-green-100 text-green-700"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4 flex gap-1">
                      {userState.user.role === "Admin" && user.role === "Super Admin" ? null : (
                        <>
                        <button
                          onClick={() => deleteUser(user._id)}
                          className="flex items-center gap-2 rounded-lg bg-red-100 px-3 py-1 text-sm font-medium text-red-600 transition hover:bg-red-200"
                          title="Delete User"
                          >
                          <Trash size={16} />
                      
                        </button>
                        {user.role !== "Student" ? 
                        <button
                          onClick={() => setAssignUser(user)}
                          className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600 transition hover:bg-gray-200"
                          title="Assign Department"
                          >
                          <Building2 size={16} />
                         
                        </button>:""}
                          </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-slate-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="mb-5 text-2xl font-bold text-slate-900">Add User</h2>

            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-[#0b1f3a] focus:bg-white"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-[#0b1f3a] focus:bg-white"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="md:col-span-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-[#0b1f3a] focus:bg-white"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-[#0b1f3a] focus:bg-white"
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-[#0b1f3a] focus:bg-white"
              />
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="md:col-span-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-[#0b1f3a] focus:bg-white"
              >
                <option value="Student">Student</option>
                <option value="Admin">Admin</option>
                <option value="Staff">Staff</option>
              </select>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 font-medium text-slate-600 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={handleCreateUser}
                disabled={loading}
                className="rounded-xl bg-[#0b1f3a] px-4 py-2.5 font-medium text-white transition hover:bg-[#112d4d] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating..." : "Create User"}
              </button>
            </div>
          </div>
        </div>
      )}

      {assignUser && (
        <AssignDepartment
          user={assignUser}
          onClose={() => setAssignUser(null)}
          onAssigned={handleDepartmentAssigned}
        />
      )}
    </div>
  );
}