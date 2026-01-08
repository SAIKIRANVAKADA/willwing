import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Cloud,
  Lock,
  Users,
  Linkedin,
  Twitter,
  Mail,
  MapPin,
  ArrowUpRight,
  Clock,
} from "lucide-react";

export default function SiteFooter() {
  const LinkedIn="https://www.linkedin.com/company/willwing"
  const twitter = "";

  const recipient = 'willwingtech@gmail.com';
  const subject = 'Inquiry about your service';
  const body = 'Hello, I have a question about...'
  const mailhref = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  


  const [isOpen, setIsOpen] = useState(false);
  const [nextOpenTime, setNextOpenTime] = useState("");

  /* ------------------------------
     Business Hours Logic
  ------------------------------ */
  useEffect(() => {
    const checkBusinessHours = () => {
      const now = new Date();
      const ist = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
      );

      const d = ist.getDay();
      const h = ist.getHours();
      const m = ist.getMinutes();

      const isWeekday = d >= 1 && d <= 6 ;
      const isOpenNow =
        isWeekday && ((h > 10 || (h === 10 && m >= 0)) && h < 20);

      setIsOpen(isOpenNow);

      if (!isOpenNow) {
        const days = [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ];
        setNextOpenTime(`See you at 10:00 AM on ${days[d === 6 ? 1 : d + 1]}`);
      }
    };

    checkBusinessHours();
    const i = setInterval(checkBusinessHours, 60000);
    return () => clearInterval(i);
  }, []);

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#02040A] via-[#050914] to-[#02040A] text-slate-100">
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_15%_20%,rgba(249,115,22,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_85%_80%,rgba(249,115,22,0.05),transparent_65%)]" />
      </div>

      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-orange-500/70 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20 mb-16 bg-[#05070E]/95 backdrop-blur-xl rounded-t-3xl border-anim-wrapper">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-14 gap-x-12">

          {/* Brand */}
          <div>
            <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Will<span className="text-orange-500">Wing</span>
            </h3>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-slate-300 max-w-sm">
              Enterprise-grade Identity & Access Management solutions engineered for scale, security, and compliance.
            </p>

            <div className="mt-6 flex gap-5">
              {[Linkedin, Twitter, Mail].map((Icon, i) => (
                <a key={i} href={Icon == Linkedin ? LinkedIn: Icon == Twitter? twitter : mailhref } target="_blank" className="text-orange-500 hover:scale-110 transition">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-5 text-xs font-semibold tracking-widest text-orange-500 uppercase">Services</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-3"><ShieldCheck size={16} className="text-orange-500" /> Identity Governance</li>
              <li className="flex items-center gap-3"><Users size={16} className="text-orange-500" /> Access Management</li>
              <li className="flex items-center gap-3"><Lock size={16} className="text-orange-500" /> Privileged Access</li>
              <li className="flex items-center gap-3"><Cloud size={16} className="text-orange-500" /> Cloud IAM</li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="mb-5 text-xs font-semibold tracking-widest text-orange-500 uppercase">Solutions</h4>
            <ul className="space-y-3">
              {["Identity Governance", "Access Management", "Privileged Access", "Cloud IAM"].map(item => (
                <li key={item} className="rounded-md border border-orange-500/25 px-4 py-2 text-sm text-slate-300 hover:bg-orange-500/10 transition">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-xs font-semibold tracking-widest text-orange-500 uppercase">Contact</h4>

            <div className="mb-5 flex gap-3 text-sm text-slate-300">
              <MapPin size={16} className="text-orange-500 mt-1" />
              <span>India – Global Delivery<br />Enterprise & Startup Clients</span>
            </div>

            <div
              className={`mb-5 flex items-center gap-3 rounded-lg px-4 py-3 text-xs font-semibold ${
                isOpen
                  ? "bg-green-500/20 text-green-300"
                  : "bg-red-500/20 text-red-300"
              }`}
            >
              <Clock size={14} />
              {isOpen ? "We are Open Now" : `Closed • ${nextOpenTime}`}
            </div>

            <a
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-lg bg-orange-500 px-6 py-3 text-sm font-bold text-black hover:brightness-110 transition"
            >
              Talk to an IAM Expert
            </a>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} WillWing Tech Services Pvt Ltd. All rights reserved.
        </div>
      </div>

      <style jsx>{`
        .border-anim-wrapper {
          position: relative;
        }
        .border-anim-wrapper::before {
          content: "";
          position: absolute;
          inset: 0;
          padding: 1px;
          border-radius: 1.5rem;
          background: linear-gradient(
            120deg,
            rgba(249,115,22,0),
            rgba(249,115,22,0.8),
            rgba(249,115,22,0)
          );
          background-size: 300% 300%;
          animation: borderFlow 6s linear infinite;
          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
        
        @keyframes borderFlow {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }
      `}</style>
    </footer>
  );
}