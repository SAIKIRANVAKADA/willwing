import React, { useState } from "react";

export default function CareersForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // ✅ helper OUTSIDE handleSubmit
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = reject;
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!firstName || !lastName || !resume) {
      setError("All fields are required");
      return;
    }

    if (resume.size > 5 * 1024 * 1024) {
      setError("File must be under 5MB");
      return;
    }

    setLoading(true);

    try {
      const base64File = await fileToBase64(resume);

     const response = await fetch(
  "https://script.google.com/macros/s/AKfycbwB6o8vSmctamf_X3jD2a5yw9UeoMakPYyrLtzpMCZqMqBEmZjD0f2XYbvbwiXk1yBouA/exec",
  {
    method: "POST",
    body: JSON.stringify({
      firstName,
      lastName,
      file: base64File,
      fileName: resume.name,
      mimeType: resume.type,
    }),
  }
);


      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message);
      }

      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError(err.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-green-100 rounded">
        <h2 className="text-xl font-semibold text-green-700">
          Application Submitted Successfully
        </h2>
        <p className="mt-2 text-green-600">
          We will contact you if shortlisted.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded space-y-4"
    >
      <h2 className="text-xl font-semibold">Careers Form</h2>

      {error && <p className="text-red-600">{error}</p>}

      <input
        type="text"
        placeholder="First Name"
        className="w-full border p-2 rounded"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Last Name"
        className="w-full border p-2 rounded"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        className="w-full"
        onChange={(e) => setResume(e.target.files[0])}
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
