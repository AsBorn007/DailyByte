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
    <div>
      <input
        value={searchItem}
        onChange={inputHandleChange}
        type="text"
        placeholder="Search News"
      />

    </div>
  );
};

export default SearchBar;
 