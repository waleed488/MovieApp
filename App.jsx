import { useEffect, useState } from 'react';
import './App.css';
import MovieCard from './MovieCard';
import SearchIcon from './search.svg';

//2ec1eef2

const API_URL='http://www.omdbapi.com?apikey=2ec1eef2';

const movie1={
    "Title": "The Batman",
    "Year": "2022",
    "imdbID": "tt1877830",
    "Type": "movie",
    "Poster": "https://m.media-amazon.com/images/M/MV5BMmU5NGJlMzAtMGNmOC00YjJjLTgyMzUtNjAyYmE4Njg5YWMyXkEyXkFqcGc@._V1_SX300.jpg"

}



  
function App() {
     const[movies,setMovie]=useState([]);
     const [searchTerm,setSearchTerm]=useState("");

  const searchMovie=async(title)=>{
    const response=await fetch(`${API_URL}&s=${title}`);

    const data=await response.json();

    console.log(data.Search);

    setMovie(data.Search)
    
  }

  useEffect(()=>{
     searchMovie('Superman')
  },[]);
  

  return (
   <div className="app">
     <h1>MovieLand </h1>
 

   <div className="search">
      <input placeholder='Search for movies'
       value={searchTerm}
       onChange={(e)=>setSearchTerm(e.target.value)}
      />
      <img src={SearchIcon} 
      alt="Search"
      onClick={()=>searchMovie(searchTerm)}
       />
   </div>
      {movies?.length > 0 ? (
        <div className="container">
          {movies.map((movie) => (
            <MovieCard movie={movie} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No movies found</h2>
        </div>
      )}
    
   

     </div>
  )
}

export default App
