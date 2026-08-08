
import { useState } from "react";
import http from "../lib/http";

interface EmployeeFormProps {
  type: "create" | "update";
  onSuccess: (message: string) => void;
  onCancel: () => void;
}

interface EmployeeFormData {
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  salary: string;
}

const EmployeeForm = ({
  type,
  onSuccess,
  onCancel,
}: EmployeeFormProps) => {
  const [employeeId, setEmployeeId] = useState("");

  const [form, setForm] = useState<EmployeeFormData>({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError("");

    if (type === "update" && !employeeId.trim()) {
      setError("Employee ID is required.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: Number(form.phone),
        department: form.department,
        designation: form.designation,
        salary: Number(form.salary),
      };

      console.log("Sending employee data:", payload);

      let response;

      if (type === "create") {
        response = await http.post(
          "/employee",
          payload
        );
      } else {
        response = await http.put(
          `/employee/${employeeId}`,
          payload
        );
      }

      console.log("Backend response:", response.data);

      onSuccess(
        type === "create"
          ? "Employee created successfully."
          : "Employee updated successfully."
      );

    } catch (err: any) {
      console.error("Employee request failed:", err);

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Something went wrong.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl bg-zinc-900 border border-zinc-700 rounded-xl p-5">

      <h2 className="text-lg font-semibold mb-4">
        {type === "create"
          ? "Create Employee"
          : "Update Employee"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-3"
      >

        {type === "update" && (
          <input
            value={employeeId}
            onChange={(e) =>
              setEmployeeId(e.target.value)
            }
            placeholder="Employee ID"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 outline-none focus:border-indigo-500"
          />
        )}

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 outline-none focus:border-indigo-500"
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 outline-none focus:border-indigo-500"
        />

        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          required
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 outline-none focus:border-indigo-500"
        />

        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
          required
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 outline-none focus:border-indigo-500"
        />

        <input
          name="designation"
          value={form.designation}
          onChange={handleChange}
          placeholder="Designation"
          required
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 outline-none focus:border-indigo-500"
        />

        <input
          name="salary"
          type="number"
          value={form.salary}
          onChange={handleChange}
          placeholder="Salary"
          required
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 outline-none focus:border-indigo-500"
        />

        {error && (
          <div className="bg-red-900/40 border border-red-700 text-red-300 rounded-lg p-3 text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-2 pt-2">

          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-700 rounded-lg py-2 transition"
          >
            {loading
              ? "Saving..."
              : type === "create"
              ? "Create Employee"
              : "Update Employee"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-5 bg-zinc-700 hover:bg-zinc-600 rounded-lg"
          >
            Cancel
          </button>

        </div>

      </form>
    </div>
  );
};

export default EmployeeForm;

