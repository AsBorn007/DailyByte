import { useEffect, useState } from "react";


const SearchBar = ({ onSearch }) => {
const [searchItem , setSearchItem] = useState("")
const [debaounceValue , setdebaounceValue] =  useState("")

useEffect(()=>{
  const timer = setTimeout(() => {
    setdebaounceValue(searchItem.trim())
  }, 500);

  return ()=>{
  clearTimeout (timer)
  }
},[searchItem])

useEffect(()=>{
onSearch(debaounceValue)
},[debaounceValue , onSearch])

const inputHandleChange = (e) => {
  setSearchItem(e.target.value)
}

  return (
    <div className="relative w-full group">
      {/* Search icon */}
      <svg
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-red-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" d="M21 21l-4.3-4.3" />
      </svg>

      <input
        value={searchItem}
        onChange={inputHandleChange}
        type="text"
        placeholder="Search News"
        className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 hover:border-gray-300 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100"
      />
    </div>
  );
};

export default SearchBar;