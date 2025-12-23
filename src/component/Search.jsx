import { useDispatch,useSelector  } from 'react-redux';
import{fetchwather} from '../store/Action/watheraction'
import{setcity} from '../store/Action/watheraction'
function Search(){
  const dispatch=useDispatch()
  const city=useSelector(state=> state.weather.city)
const handleChange=(e)=>{
  dispatch(setcity(e.target.value))
}

const handleSearch=()=>{
  dispatch(fetchwather(city))
}
return(
  <div className="join ">
<label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" 
  required 
  placeholder="Search" 
  onChange={handleChange}
  value={city}
  />
</label>
<button onClick={handleSearch}className=" join-item  btn btn-accent">Search</button>
</div>
)
}
export default Search;