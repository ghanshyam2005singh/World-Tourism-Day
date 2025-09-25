import React, { useState } from "react";

type UserFormProps = {
  onSubmit: (data: {
    name: string;
    gender: string;
    profession: string;
    email: string;
    [key: string]: string;
  }) => void;
};

const professions = [
  "Student",
  "Teacher",
  "Worker",
  "Researcher",
  "Other",
];

const UserForm: React.FC<UserFormProps> = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    profession: "",
    email: "",
  });
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.gender || !form.profession || !form.email) {
      setError("All fields are required.");
      return;
    }
    onSubmit(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded shadow p-6 w-full max-w-md flex flex-col gap-4"
    >
      <label>
        Name
        <input
          type="text"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          className="mt-1 w-full border rounded px-2 py-1"
        />
      </label>
      <label>
        Gender
        <select
          name="gender"
          required
          value={form.gender}
          onChange={handleChange}
          className="mt-1 w-full border rounded px-2 py-1"
        >
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </label>
      <label>
        Profession
        <select
          name="profession"
          required
          value={form.profession}
          onChange={handleChange}
          className="mt-1 w-full border rounded px-2 py-1"
        >
          <option value="">Select</option>
          {professions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      <label>
        Email
        <input
          type="email"
          name="email"
          required
          value={form.email}
          onChange={handleChange}
          className="mt-1 w-full border rounded px-2 py-1"
        />
      </label>
      {/* Add more fields as needed */}
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <button
        type="submit"
        className="bg-[#0057b7] hover:bg-[#003580] text-white font-semibold px-4 py-2 rounded"
      >
        Submit & Generate Certificate
      </button>
    </form>
  );
};

export default UserForm;