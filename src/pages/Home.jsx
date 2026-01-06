import MovieCard from "../components/MovieCard";
import { useState , useEffect, use} from "react";
import './Home.css';
import { searchMovies, getpopularMovies } from "../services/api"; 

function Home() {

    const [searchTerm, setSearchTerm] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const loadPopularMovies = async () => {
        try {
          const popularMovies = await getpopularMovies();
          setMovies(popularMovies);
        }catch (error) {
          console.error("Error fetching popular movies:", error);
          setError("Failed to fetch popular movies.");
        }
        finally {
          setLoading(false);
        }
      };
      loadPopularMovies();
    }, []
  );


    const handleSearch = async (e) => {
        e.preventDefault();
        if(!searchTerm.trim()) return;
        if(loading) return;
        setLoading(true);

        try {
          const searchedMovies = await searchMovies(searchTerm);
          setMovies(searchedMovies);
          setError(null);
        } catch (error) {
          console.error("Error searching movies:", error);
          setError("Failed to search movies.");
        } finally {
          setLoading(false);
        }
    };

  return (
    <div className="home">
        <form className="search-form" onSubmit={handleSearch}>
            <input type="text" 
             placeholder="Search for movies..." 
             className="search-input"
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)} />
            <button type="submit" className="search-button">Search</button>
        </form>

        {loading ?  <div className="loading">Loading movies...</div> : <div className="movies-grid">
            {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>}

      
    </div>
  );
}

export default Home;