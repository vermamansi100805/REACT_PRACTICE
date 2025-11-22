import { IoMdSearch } from "react-icons/io";
const SearchCourses = ({handleSearch}) => {
  return (
    <div className="searchBlock">
        <span>
            <input type="text" placeholder="search courses" onInput={(e)=>handleSearch(e.target.value)}/>
        </span>
        <span className="searchIcon">
           <IoMdSearch />
        </span>
    </div>
  )
}

export default SearchCourses