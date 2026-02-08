import React from "react";
import Header from "./Header";

import Hero from "./Hero";
import TensesPage from "./TensesPage";
import HomeCourses from "./HomeCourses";
import Feedback from "./Feedback";
import WhyUs from "./WhyUs";
import Pricing from "./Pricing";
import Faq from "./Faq";

function Home() {
  return <div>
    {/* <Header/> */}
    <Hero/>
    <HomeCourses/>
    <Feedback/>
    <WhyUs/>
    <Pricing/>
    <Faq/>
    
    
    {/* <TensesPage/> */}
  </div>;
}

export default Home;
