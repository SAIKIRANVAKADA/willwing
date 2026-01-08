import { BrowserRouter, Routes, Route } from "react-router-dom";

/* ---------- Main ---------- */
import Home from "./Main_Sections/Home";
import AboutUs from "./Main_Sections/AboutUs";
import Careers from "./Main_Sections/Careers";
import WillWingCareers from "./Main_Sections/Carrers";
import Contact from "./Main_Sections/Contact";

/* ---------- Layout ---------- */
import NavBar from "./Main_Sections/NavBar";
import SiteFooter from "./Main_Sections/Foooter";

/* ---------- Services ---------- */
import ServicesLandingPage from "./Services_Sections/Services_LandingPage";
import AdvisoryAssessment from "./Services_Sections/Advisory_Assesment";
import ProfessionalService from "./Services_Sections/Professional_Service";
import ManagedService from "./Services_Sections/Managed_Service";
import StaffAugmentation from "./Services_Sections/Staff_Agumentation";

/* ---------- Technology ---------- */
import TechnologiesLanding from "./Technologies_Sections/Technologies";
import WebTechnology from "./Technologies_Sections/WebTechnology";
import AITechnology from "./Technologies_Sections/AI_Technology";
import IAMCyberSecurity from "./Technologies_Sections/IAM_CyberSecurity";
import MobilityCloud from "./Technologies_Sections/Mobility_Cloud";

/* ---------- IAM ---------- */
import IamSolutionsHub from "./IAM_Sections/IamLandingPage";
import IgaPage from "./IAM_Sections/I_G_A";
import AmPage from "./IAM_Sections/A_M";
import CiamPage from "./IAM_Sections/C_I_A_M";
import PamPage from "./IAM_Sections/P_A_M";



import ScrollToTop from "./ScrollToTop";


/* ---------- Layout ---------- */
const Layout = ({ children }) => (
  <>
    <NavBar />
    {children}
    <SiteFooter />
  </>
);

export default function AppRouter() {
  return (
    <BrowserRouter>
            <ScrollToTop />
      <Routes>

        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/about" element={<Layout><AboutUs /></Layout>} />
        <Route path="/careers" element={<Layout><Careers /></Layout>} />
        <Route path="/careers/live" element={<Layout><WillWingCareers /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />

        <Route path="/services" element={<Layout><ServicesLandingPage /></Layout>} />
        <Route path="/services/advisory" element={<Layout><AdvisoryAssessment /></Layout>} />
        <Route path="/services/implementation" element={<Layout><ProfessionalService /></Layout>} />
        <Route path="/services/managed" element={<Layout><ManagedService /></Layout>} />
        <Route path="/services/staff-augmentation" element={<Layout><StaffAugmentation /></Layout>} />

        <Route path="/technology" element={<Layout><TechnologiesLanding /></Layout>} />
        <Route path="/technology/web" element={<Layout><WebTechnology /></Layout>} />
        <Route path="/technology/ai" element={<Layout><AITechnology /></Layout>} />
        <Route path="/technology/iam-cybersecurity" element={<Layout><IAMCyberSecurity /></Layout>} />
        <Route path="/technology/mobility-cloud" element={<Layout><MobilityCloud /></Layout>} />

        <Route path="/iam-solutions" element={<Layout><IamSolutionsHub /></Layout>} />
        <Route path="/iam-solutions/iga" element={<Layout><IgaPage /></Layout>} />
        <Route path="/iam-solutions/am" element={<Layout><AmPage /></Layout>} />
        <Route path="/iam-solutions/ciam" element={<Layout><CiamPage /></Layout>} />
        <Route path="/iam-solutions/pam" element={<Layout><PamPage /></Layout>} />

        <Route path="*" element={<Layout><div className="min-h-screen flex items-center justify-center">404</div></Layout>} />

      </Routes>
    </BrowserRouter>
  );
}
