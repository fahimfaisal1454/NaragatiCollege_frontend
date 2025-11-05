
import '../App.css'

import HeroSection from '../components/HeroSection.jsx';
import AboutCollege from '../pages/AboutCollege.jsx'
import Administration from '../pages/Administration.jsx'
import PrinciplesSaying from '../components/PrinciplesSaying.jsx';
const Home = () => {

  return (
    <div className=" bg-gray-100">
     <HeroSection />
     <AboutCollege/>
     
     <PrinciplesSaying/>
     <Administration/>
      </div>
  );
};

export default Home;


