import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Components/Header/Header';
import Notices from '../Components/Notices/Notices';
import Footer from '../Components/Footer/Footer';

const Main = () => {
  return (
    <div className="flex flex-col min-h-screen">
      

      {/* Header Below Notice Bar */}
      <div className="fixed top-8 left-0 right-0 z-50">
        <Header />
      </div>

      {/* Main Content */}
      <div className="flex-grow bg-[#D2D3D4]"> 
        <Outlet />
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Main;
