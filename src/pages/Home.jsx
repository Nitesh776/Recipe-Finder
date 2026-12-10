import { useEffect, useState } from "react";
import axios from "axios";
import RecipeCard from "../components/Recipecard";
import useLoading from "../Hooks/useLoading";

function Home() {
  // Store all recipes fetched from API
  const [recipes, setRecipes] = useState([]);

  // Store total number of recipes available
  const [total, setTotal] = useState(0);

 // const [loading, setLoading] = useState(true);

  const [errorMsg, setErrorMsg] = useState("");

  const { loading, startLoading, stopLoading } = useLoading();

  // Store current search query
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch recipes from API
  async function fetchRecipes(skipcount, query = "") {
   // setLoading(true);
   startLoading();
    setErrorMsg(""); // Clear previous error

    try {
      // Base API URL
      let url = "https://dummyjson.com/recipes";

      // If search query exists, use search API endpoint
      if (query) {
        url = "https://dummyjson.com/recipes/search";
      }

      // Send GET request with limit, skip and search query
      const response = await axios.get(url, {
        params: {
          limit: 6,
          skip: skipcount,
          ...(query && { q: query }),
        },
      });

      // Get recipes from API response
      const newRecipes = response.data.recipes || [];

      // If skip is 0, replace old data; otherwise add new data
      setRecipes((prev) =>
        skipcount === 0 ? newRecipes : [...prev, ...newRecipes],
      );

      // Store total matching recipes
      setTotal(response.data.total);
    } catch (error) {
      // Handle API errors
      console.error("Failed to fetch recipes:", error);

      setErrorMsg("Failed to fetch recipes!");
    } finally {
      // Stop loading after API request completes
      // setLoading(false);
      stopLoading();
    }
  }

  // Run API request when component loads for the first time
  useEffect(() => {
    fetchRecipes(0);
  }, []);

  function handleSearch(e) {
    // console.log(e.target);
    e.preventDefault();
    const form = new FormData(e.target);
    let query = form.get("query").trim();
    setSearchQuery(query);

    if (query) {
      fetchRecipes(0, query);
    } else {
      fetchRecipes(0);
    }
  }

  if (errorMsg) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <p className="text-center text-accent ">{errorMsg}</p>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Search form */}
      <form
        onSubmit={handleSearch}
        className="flex gap-2 max-w-md mx-auto mb-8"
      >
        {/* Search input field */}
        <input
          type="text"
          name="query"
          placeholder="Search recipes..."
          className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
        />

        {/* Submit search form */}
        <button
          type="submit"
          className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium"
        >
          Search
        </button>

        {/* {recipes.length === 0 && searchQuery && (
          <p className="text-center text-muted">
            {`No recipes found for \`${searchQuery}\``}
          </p>
        )} */}
      </form>

      {loading && <p className="text-center py-6 text-muted">Loading...</p>}

      {!loading && recipes.length === 0 && (
        <p className="text-center py-6 text-muted">
          {`No recipes available. '${searchQuery}'`}
        </p>
      )}

      {/* Display recipes in grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* map() displays each recipe using RecipeCard */}
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {/* Show Load More if more recipes are available */}
      {recipes.length < total && (
        <div className="text-center mt-8">
          <button
            type="button"
            // Fetch next recipes with current search query
            onClick={() => fetchRecipes(recipes.length, searchQuery)}
            className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
          >
            Load More
          </button>
        </div>
      )}
    </main>
  );
}

export default Home;
