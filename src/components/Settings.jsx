import { useContext, useEffect, useState } from "react";
import { Check, LoaderCircle, Pencil, X } from "lucide-react";
import Input from "./Input";
import userContext from "../context/UserContext";
import alertContext from "../context/AlertContext";
import { updateUserProfile } from "../api/user";

const Settings = ({ setOpenSettings }) => {
  const { user, setUser } = useContext(userContext);
  const { setAlertOptions } = useContext(alertContext);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    email: user?.email ?? "",
  });

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenSettings(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setOpenSettings]);

  const handleChange = (field) => (event) => {
    setFormData((previous) => ({
      ...previous,
      [field]: event.target.value,
    }));
  };

  const handleCancel = () => {
    setFormData({
      firstName: user?.firstName ?? "",
      lastName: user?.lastName ?? "",
      email: user?.email ?? "",
    });
    setIsEditing(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const details = {};
    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const email = formData.email.trim();
    
    if (firstName) details.firstName = firstName;
    if (lastName) details.lastName = lastName;
    if (email) details.email = email;
if (firstName === user?.firstName) delete details.firstName;
    if (lastName === user?.lastName) delete details.lastName;
    if (email === user?.email) delete details.email;
    console.log("Details to update:", details);
    if (Object.keys(details).length === 0) {
      setAlertOptions({
        msg: "Please provide at least one field: first name, last name, or email.",
        type: "error",
      });
      return;
    }

    try {
      setSaving(true);
      const response = await updateUserProfile(details);
      setUser((previous) => ({ ...previous, ...details }));
      setFormData((previous) => ({ ...previous, ...details }));
      setIsEditing(false);
      setAlertOptions({
        msg: response?.msg || "Profile updated successfully.",
        type: "success",
      });
    } catch (error) {
      setAlertOptions({
        msg: error?.msg || "Failed to update profile.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          setOpenSettings(false);
        }
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-900/20">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-[#0b1f3a]">Account Settings</h2>
            <p className="mt-1 text-sm text-slate-500">
              View and update your personal details.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpenSettings(false)}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            title="Close"
            aria-label="Close settings"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-6 px-6 py-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b1f3a] text-lg font-semibold text-white">
                {formData.firstName?.[0] || "U"}
                {formData.lastName?.[0] || "S"}
              </div>
              <div>
                <p className="font-semibold text-slate-800">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-sm text-slate-500">{user?.email}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="settings-first-name"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  First name
                </label>
                <Input
                  id="settings-first-name"
                  value={formData.firstName}
                  onChange={handleChange("firstName")}
                  isDisable={!isEditing}
                  placeholder="First name"
                />
              </div>

              <div>
                <label
                  htmlFor="settings-last-name"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Last name
                </label>
                <Input
                  id="settings-last-name"
                  value={formData.lastName}
                  onChange={handleChange("lastName")}
                  isDisable={!isEditing}
                  placeholder="Last name"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="settings-email"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Email
                </label>
                <Input
                  id="settings-email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange("email")}
                  isDisable={!isEditing}
                  placeholder="Email address"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="settings-role"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Role
                </label>
                <Input
                  id="settings-role"
                  value={user?.role ?? ""}
                  isDisable={true}
                  readOnly={true}
                />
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
                Edit details
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
