import React, { useEffect, useState } from "react";

// Replace the string below with your actual Google Script Web App URL
const API_URL = "https://script.google.com/macros/s/AKfycbwTSeZSK_9WVi-BOC9_PEkTxb078QpeQt0kRy4GwV9Jvd69rP50tqVS_QeSh_zBDlQL/exec";

export default function WillWingCareers() {
  const [roles, setRoles] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyRole, setApplyRole] = useState(null);
  const [success, setSuccess] = useState(false);

  // 1. Load Roles (CORB-safe JSONP)
  useEffect(() => {
    if (API_URL.includes("YOUR_ID")) return; // Prevent run if URL not set

    const cb = `jsonp_${Date.now()}`;
    window[cb] = (data) => {
      setRoles(data);
      setFiltered(data);
      setLoading(false);
      delete window[cb];
    };

    const script = document.createElement("script");
    // Ensure the URL is built correctly
    script.src = `${API_URL}?callback=${cb}`;
    script.onerror = () => setLoading(false);
    document.body.appendChild(script);
    
    return () => { 
      if(document.body.contains(script)) document.body.removeChild(script); 
      delete window[cb];
    };
  }, []);

  const handleApply = async (formData, file, roleTitle) => {
    try {
      const base64Data = await toBase64(file);
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "N/A",
        role: roleTitle,
        fileName: file.name,
        resumeBase64: base64Data.split(",")[1] 
      };

      await fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "text/plain" }
      });

      setSuccess(true);
      setApplyRole(null);
      setTimeout(() => setSuccess(false), 6000);
    } catch (err) {
      alert("Submission failed. Check your connection.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 font-sans">
      <h1 className="text-4xl font-black mb-8">Careers</h1>
      <input 
        className="w-full p-4 border rounded-xl mb-8 shadow-sm" 
        placeholder="Search roles..." 
        onChange={e => {
          const q = e.target.value.toLowerCase();
          setFiltered(roles.filter(r => r.title?.toLowerCase().includes(q)));
        }} 
      />

      {success && <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">✓ Application Sent!</div>}

      {loading ? <p>Loading...</p> : (
        <div className="space-y-4">
          {filtered.map((job, i) => (
            <div key={i} className="p-6 border rounded-2xl flex justify-between items-center shadow-sm">
              <div>
                <h3 className="text-xl font-bold">{job.title}</h3>
                <p className="text-gray-500">{job.location}</p>
              </div>
              <button onClick={() => setApplyRole(job.title)} className="bg-black text-white px-8 py-2 rounded-full font-bold">Apply</button>
            </div>
          ))}
        </div>
      )}

      {applyRole && <ApplyModal role={applyRole} onClose={() => setApplyRole(null)} onSubmit={handleApply} />}
    </div>
  );
}

function ApplyModal({ role, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <form onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        await onSubmit(form, file, role);
        setLoading(false);
      }} className="bg-white p-8 rounded-3xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Apply for {role}</h2>
        <input required className="w-full border p-3 rounded-xl mb-3" placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
        <input required type="email" className="w-full border p-3 rounded-xl mb-3" placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
        <input className="w-full border p-3 rounded-xl mb-4" placeholder="Phone" onChange={e => setForm({...form, phone: e.target.value})} />
        <input required type="file" accept=".pdf" className="mb-6 block w-full text-sm" onChange={e => setFile(e.target.files[0])} />
        <div className="flex gap-4">
          <button type="button" onClick={onClose} className="flex-1 p-3 bg-gray-100 rounded-xl">Cancel</button>
          <button disabled={loading} className="flex-1 p-3 bg-blue-600 text-white rounded-xl font-bold">{loading ? "Sending..." : "Submit"}</button>
        </div>
      </form>
    </div>
  );
}

function toBase64(file) {
  return new Promise((r, j) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => r(reader.result);
    reader.onerror = j;
  });
}