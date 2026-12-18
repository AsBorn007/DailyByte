
import { Link } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";
import { logo } from "../../Static/Data";
import SearchBar from "../../Components/SearchBar/SearchBar";
import { useEffect } from "react";
import { getNewsData } from "../../Api/NewsApi";

const Header = ({onSearch }) => {

useEffect(()=>{
  getNewsData()
},[])

  return (
    <header className="w-full bg-white border-b border-gray-200">

      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row items-center  justify-between gap-6 py-4">

          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src={logo}
              alt="Site Logo"
              className="w-15 sm:w-40 h-15 object-cover"
            />
          </Link>
             {/* Navigation */}
      <div className="border-t border-gray-100">
        <Navbar />
      </div>
          {/* Search Bar */}
          <div className="flex-1 max-w-md">
            <SearchBar  onSearch={onSearch }/>
          </div>

        </div>
      </div>

   

    </header>
  );
};

export default Header;
