import { Outlet } from "react-router-dom";
import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import { useState } from "react";

const Layout = () => {
  const [debounceValue , setdebounceValue] = useState("")
  return (
    <div>
      <Header  onSearch={setdebounceValue}/>
      <main>
        <Outlet context={ {debounceValue}} />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
