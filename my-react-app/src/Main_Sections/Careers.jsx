import React, { useState } from "react";

export default function Careers() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const fileToBase64 = file =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = reject;
    });

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");

    if (!firstName || !lastName || !email || !resume) {
      setError("All fields are required");
      return;
    }

    if (resume.size > 5 * 1024 * 1024) {
      setError("File must be under 5MB");
      return;
    }

    setLoading(true);

    try {
      const base64 = await fileToBase64(resume);

      const res = await fetch(
        "https://script.google.com/macros/s/AKfycbz4FAG8zHBcpsotsr_cfEpymokKu7NN11lcT1m2I6dlMvvmrUULix8MnM179Wdi5ruT/exec",
        {
          method: "POST",
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            file: base64,
            fileName: resume.name,
            mimeType: resume.type
          })
        }
      );

      const result = await res.json();

      if (!result.success) {
        setError(result.message);
      } else {
        setSuccess(true);
      }
    } catch {
      setError("Submission failed");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto mt-8 p-6 bg-green-100 rounded">
        <h2 className="text-lg font-semibold text-green-700">
          Application Submitted
        </h2>
        <p>A confirmation email has been sent to your inbox.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-8 p-6 bg-white shadow rounded space-y-4"
    >
      {error && <p className="text-red-600">{error}</p>}

      <input
        className="w-full border p-2 rounded"
        placeholder="First Name"
        onChange={(e) => setFirstName(e.target.value)}
      />
      <input
        className="w-full border p-2 rounded"
        placeholder="Last Name"
        onChange={(e) => setLastName(e.target.value)}
      />
      <input
        type="email"
        className="w-full border p-2 rounded"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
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
        className="w-full py-2 bg-blue-600 text-white rounded disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
