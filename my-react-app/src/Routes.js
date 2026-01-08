import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Layout */
import NavBar from "../Main_Sections/NavBar";
import Footer from "../Main_Sections/Footer";

/* Main Pages */
import Home from "./Main_Sections/Home";
import AboutUs from "../Main_Sections/AboutUs";
import Careers from "../Main_Sections/Careers";
import Contact from "../Main_Sections/Contact";

/* IAM Sections */
import IAMLandingPage from "../IAM_Sections/IamLandingPage";
import IAM from "../IAM_Sections/IAM";
import CIAM from "../IAM_Sections/CIAM";
import PAM from "../IAM_Sections/PAM";
import AIasIdentity from "../IAM_Sections/AI_as_identity";

/* Services */
import ServicesLandingPage from "../Services_Sections/Services_LandingPage";
import AdvisoryAssessment from "../Services_Sections/Advisory_Assessment";
import ProfessionalService from "../Services_Sections/Professional_Service";
import ManagedService from "../Services_Sections/Managed_Service";
import StaffAugmentation from "../Services_Sections/Staff_Augmentation";

/* Technology */
import Technologies from "../Technologies_Sections/Technologies";
import Technology from "../Technologies_Sections/AI_Technology";
import IAMCyberSecurity from "../Technologies_Sections/IAM_CyberSecurity";
import MobilityCloud from "../Technologies_Sections/Mobility_Cloud";
import WebTechnology from "../Technologies_Sections/WebTechnology";

function Layout() {
  return (
    <>
      <NavBar />
      <main className="min-h-screen">
        {/* Routed pages appear here */}
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

import { Outlet } from "react-router-dom";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>

          {/* MAIN */}
          {/* <Route path="/" element={<Home />} /> */}
          {/* <Route path="/about-us" element={<AboutUs />} /> */}
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />

          {/* IAM */}
          <Route path="/iam" element={<IAMLandingPage />} />
          <Route path="/iam/core" element={<IAM />} />
          <Route path="/iam/ciam" element={<CIAM />} />
          <Route path="/iam/pam" element={<PAM />} />
          <Route path="/iam/ai-as-identity" element={<AIasIdentity />} />

          {/* SERVICES */}
          <Route path="/services" element={<ServicesLandingPage />} />
          <Route path="/services/advisory-assessment" element={<AdvisoryAssessment />} />
          <Route path="/services/professional" element={<ProfessionalService />} />
          <Route path="/services/managed" element={<ManagedService />} />
          <Route path="/services/staff-augmentation" element={<StaffAugmentation />} />

          {/* TECHNOLOGY */}
          <Route path="/technology" element={<Technologies />} />
          <Route path="/technology/ai" element={<Technology />} />
          <Route path="/technology/iam-cybersecurity" element={<IAMCyberSecurity />} />
          <Route path="/technology/mobility-cloud" element={<MobilityCloud />} />
          <Route path="/technology/web" element={<WebTechnology />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}
