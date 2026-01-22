import React from 'react'
import Home from './Main_Sections/Home'
import DotGrid from './assets/Dotted'
import Careers from './Main_Sections/Careers'
import {TechnologiesSection} from './Main_Sections/Home'
// import Test from './Test'
// import WillWingCareers from './Main_Sections/Carrers'
import Header from './Main_Sections/NavBar'
// import Header from './Test2' 
import IamSolutionsHub from './IAM_Sections/IamLandingPage'
import TechnologiesLanding from './Technologies_Sections/Technologies'
import WebTechnology from './Technologies_Sections/WebTechnology'
import IgaPage from './IAM_Sections/I_G_A'
import SiteFooter from './Main_Sections/Foooter'
import AppRouter from './AppRouter'
// import IamLandingWithBackground from './assets/Dotted'
// import {OrbitalBackground } from './assets/Lock'
import WillWingCareers from './Test'
import GlobePreview from './Test'





const App = () => {
  return (
    < >
  {/* <Header/> */}

  {/* <Home /> */}
{/* <div style={{ width: '100%', height: '100%', position: 'relative', zIndex:1 }}>
  <DotGrid
    dotSize={10}
    gap={15}
    baseColor="#C0C0C0"
    activeColor="#e87630"
    proximity={120}
    shockRadius={250}
    shockStrength={5}
    resistance={750}
    returnDuration={1.5}
  />
</div> */}
{/* <GlobePreview/> */}
      
       {/* <IgaPage/>   */}
      {/* <Careers/> */}
  {/* <TechnologiesSection/> */}
  {/* <WillWingCareers /> */}

  {/* <Test /> */}
  {/* <TechnologiesLanding/> */}
  {/* <IamSolutionsHub/> */}
  {/* <WebTechnology/> */}
  {/* <SiteFooter/> */}
  <AppRouter/>
{/* <IamLandingWithBackground/>
 */}
 {/* <OrbitalBackground /> */}

    </>
  )
}

export default App