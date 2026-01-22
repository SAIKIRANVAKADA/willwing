import React, { useState } from "react";

export default function Careers() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [resume, setResume] = useState(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Convert file to Base64
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = reject;
    });

  // 🔹 Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!firstName || !lastName || !email || !resume) {
      setError("All fields are required");
      return;
    }

    if (resume.size > 5 * 1024 * 1024) {
      setError("Resume must be under 5MB");
      return;
    }

    setLoading(true);

    try {
      const base64File = await fileToBase64(resume);

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbyUaQKc2737mZ9MOHR_zT5ypgQk6IR6WDRVEfMqlNS3Hfjs9WKp4Fyoo6gcFK5u2fNT/exec",
        {
          method: "POST",
          body: JSON.stringify({
            firstName,
            lastName,
            email,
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

  // 🔹 Success UI
  if (success) {
    return (
      <div className="max-w-md mx-auto mt-12 p-6 bg-green-100 rounded text-center">
        <h2 className="text-xl font-semibold text-green-700">
          Application Submitted Successfully
        </h2>
        <p className="mt-2 text-green-600">
          A confirmation email has been sent to you.
        </p>
      </div>
    );
  }

  // 🔹 Form UI
  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-12 p-6 bg-white shadow rounded space-y-4"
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
        type="email"
        placeholder="Email"
        className="w-full border p-2 rounded"
        value={email}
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
        className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
