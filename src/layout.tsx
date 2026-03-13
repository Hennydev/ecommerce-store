import React, { useState } from "react";
import Nav from "./components/nav";
import Footer from "./components/footer";
import Banner from "./components/banner";

const Layout = ({ children }: { children: React.ReactNode }) => {
      const [showBanner, setShowBanner] = useState<boolean>(true);
  return (
    <div className="flex flex-col min-h-screen">
      <div className="sticky top-0 z-50 backdrop-blur-xl">
        {showBanner && <Banner onClose={() => setShowBanner(false)} />}
        <Nav />
      </div>

      <main className="flex-1 max-w-8xl  mx-auto w-full ">{children}</main>

      <Footer />
    </div>
  );
};

export default Layout;
