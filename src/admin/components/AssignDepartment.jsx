import { useContext, useEffect, useState } from "react";
import { Check, LoaderCircle, Pencil, X } from "lucide-react";
import Input from "../../components/Input";
import alertContext from "../../context/AlertContext";
import { fetchDepartments } from "../../api/department";
import { assignDepartmentToUser } from "../../api/admin";

const getDeptId = (dept) =>
  dept && typeof dept === "object" ? dept._id ?? "" : dept ?? "";

const AssignDepartment = ({ user, onClose, onAssigned }) => {
  const { setAlertOptions } = useContext(alertContext);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [selectedDeptId, setSelectedDeptId] = useState(getDeptId(user?.deptId));

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    let active = true;

    const loadDepartments = async () => {
      try {
        const res = await fetchDepartments();
        if (active) {
          setDepartments(Array.isArray(res) ? res : []);
        }
      } catch (error) {
        setAlertOptions({
          msg: error?.msg || "Failed to load departments.",
          type: "error",
        });
      }
    };

    loadDepartments();
    return () => {
      active = false;
    };
  }, [setAlertOptions]);

  const handleCancel = () => {
    setSelectedDeptId(getDeptId(user?.deptId));
    setIsEditing(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedDeptId) {
      setAlertOptions({ msg: "Please select a department.", type: "error" });
      return;
    }

    try {
      setSaving(true);
      const response = await assignDepartmentToUser(user._id, selectedDeptId);
      onAssigned?.(user._id, selectedDeptId);
      setIsEditing(false);
      setAlertOptions({
        msg: response?.msg || "Department assigned successfully.",
        type: "success",
      });
      onClose();
    } catch (error) {
      setAlertOptions({
        msg: error?.msg || "Failed to assign department.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const currentDeptName = departments.find(
    (department) => department._id === selectedDeptId
  )?.name;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-900/20">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-[#0b1f3a]">
              Assign Department
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and update the department for this user.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            title="Close"
            aria-label="Close assign department"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-6 px-6 py-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b1f3a] text-lg font-semibold text-white">
                {user?.firstname?.[0] || user?.firstName?.[0] || "U"}
                {user?.lastname?.[0] || user?.lastName?.[0] || "S"}
              </div>
              <div>
                <p className="font-semibold text-slate-800">
                  {user?.firstname} {user?.lastname}
                </p>
                <p className="text-sm text-slate-500">{user?.email}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="assign-first-name"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  First name
                </label>
                <Input
                  id="assign-first-name"
                  value={user?.firstname ?? user?.firstName ?? ""}
                  isDisable={true}
                  readOnly={true}
                />
              </div>

              <div>
                <label
                  htmlFor="assign-last-name"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Last name
                </label>
                <Input
                  id="assign-last-name"
                  value={user?.lastname ?? user?.lastName ?? ""}
                  isDisable={true}
                  readOnly={true}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="assign-email"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Email
                </label>
                <Input
                  id="assign-email"
                  type="email"
                  value={user?.email ?? ""}
                  isDisable={true}
                  readOnly={true}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="assign-department"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Department
                </label>
                <select
                  id="assign-department"
                  value={selectedDeptId}
                  onChange={(event) => setSelectedDeptId(event.target.value)}
                  disabled={!isEditing}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                >
                  <option value="">Select department</option>
                  {selectedDeptId && !currentDeptName && (
                    <option value={selectedDeptId}>Current department</option>
                  )}
                  {departments.map((department) => (
                    <option key={department._id} value={department._id}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-[#0b1f3a]/20 transition hover:bg-[#112d4d] disabled:opacity-60"
                >
                  {saving ? (
                    <LoaderCircle size={16} className="animate-spin" />
                  ) : (
                    <Check size={16} />
                  )}
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-[#0b1f3a]/20 transition hover:bg-[#112d4d]"
              >
                <Pencil size={16} />
                Edit department
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignDepartment;
