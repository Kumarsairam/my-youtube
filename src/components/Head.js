import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {toggleMenu} from "../utils/appSlice";
import {YOUTUBE_SEARCH_API} from "../utils/constants"
import { cacheResults } from '../utils/searchSlice';

const Head = () => {
  const [searchQuery,setSearchQuery] = useState("");
  const [suggestions,setSuggestions] = useState([]);
  const [showSuggestions,setShowSuggestions] = useState(false);

  const searchCache = useSelector((store) => store.search);
  const dispatch = useDispatch();

    useEffect(()=>{
        //API call
        //make an API call after eery key press
        //but if the difference between 2 px-3 API calls is < 200ms
        //decline the API call
       const timer = setTimeout(() => {
          if(searchCache[searchQuery]){
            setSuggestions(searchCache[searchQuery])
          }
          else{
            getSearchSuggestions()
          }
        },200);

       return () =>{
        clearTimeout(timer);
       };
    },[searchQuery]);
    const getSearchSuggestions = async()=>{
      console.log(searchQuery);
      const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
      const json = await data.json();
      // console.log(json);
      setSuggestions(json[1]);
      //update cache
      dispatch(cacheResults({
        [searchQuery] : json[1],
      }));
    }

  
  const toggleMenuHandler = () => {
    dispatch(toggleMenu())
  };
  return (
    <div className='grid grid-flow-col p-2 px-3 m-2 px-3 shadow-lg'>
        <div className='flex col-span-1'>
        <img 
        onClick={toggleMenuHandler}
        className='h-10 cursor-pointer'
        alt='menu'
         src='https://icons.veryicon.com/png/o/miscellaneous/linear-icon-45/hamburger-menu-5.png' />
         <a href='/'>
        <img className='h-14 mx-2 px-3'
        alt='youtube-logo'
        src='https://t3.ftcdn.net/jpg/06/34/31/96/360_F_634319630_txtgmPLEEQ8o4zaxec2WKrLWUBqdBBQn.jpg'/>
        </a>
        </div>
        <div className='col-span-10 px-10'>
            <input 
            className='w-1/2 px-3 border border-gray-400 p-2 rounded-l-full' 
            type='text'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
            />
            <button className='border border-gray-400 px-5 py-2 rounded-r-full bg-gray-100'>
                🔍
            </button>
            {showSuggestions && <div className='fixed bg-white py-2  px-2 w-[37rem] rounded-lg shadow-lg border border-gray-100'>
          <ul>
            {suggestions.map((s) => (
              <li key={s} className='py-2 px-3 shadow-sm hover:bg-gray-100'>
                🔍 {s}
                </li>))}
            
          </ul>
        </div>}
        </div>
        
        <div className='col-span-1'>
            <img className='h-8'
            alt='user' 
            src='https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png'/>
        </div>
    </div>
  )
}

export default Head