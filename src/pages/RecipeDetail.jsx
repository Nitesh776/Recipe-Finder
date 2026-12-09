
// React se useState aur useEffect hooks import kiye
import { useState, useEffect } from "react";

// URL se dynamic ID nikalne ke liye useParams
// Link ka use pages ke beech navigation ke liye hota hai
import { useParams, Link } from "react-router";

// API request bhejne ke liye Axios import kiya
import axios from "axios";


function RecipeDetail() {

  // URL se recipe ki ID nikal rahe hain
  // Example: localhost:5173/recipe/2
  // Ismein id = 2 hogi
  const { id } = useParams();


  // recipe state mein API se aane wali single recipe store hogi
  // Initially null rakha kyunki abhi koi recipe available nahi hai
  const [recipe, setRecipe] = useState(null);


  // Loading state batati hai ki API data fetch kar rahi hai ya nahi
  // Initially true kyunki page load hote hi API call hogi
  const [loading, setLoading] = useState(true);


  // Error state mein API request fail hone par error message store hoga
  const [errorMsg, setErrorMsg] = useState("");


  // Async function API se single recipe fetch karne ke liye
  // Async/await ka use asynchronous operation handle karne ke liye hota hai
  async function fetchRecipe() {

    try {

      // API request start hone par loading true kar diya
      setLoading(true);

      // Axios GET request se specific recipe ki details mang rahe hain
      // ${id} URL mein dynamic recipe ID add karta hai
      const response = await axios.get(
        `https://dummyjson.com/recipes/${id}`
      );

      // Console mein API ka actual response check kar sakte hain
      console.log(response.data);

      // API se mili recipe ko React state mein store kar diya
      setRecipe(response.data);

    } catch (error) {

      // API request fail hone par console mein error show hoga
      console.error("Failed to fetch recipe:", error);

      // User ko error message dikhane ke liye state update ki
      setErrorMsg("Failed to load recipe. Please try again.");

    } finally {

      // Request complete hone ke baad loading false kar diya
      // Request successful ho ya fail, finally dono cases mein chalega
      setLoading(false);
    }
  }


  // useEffect component render hone ke baad API call karta hai
  // [id] dependency hai, ID change hone par API dobara call hogi
  useEffect(() => {

    // Recipe fetch function call kiya
    fetchRecipe();

  }, [id]);


  // LOADING CONDITION
  // Jab tak API se data nahi aata, loading message show hoga
  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <p>Loading recipe...</p>
      </main>
    );
  }


  // ERROR CONDITION
  // Agar API fail ho ya recipe available na ho
  if (errorMsg || !recipe) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">

        {/* Home page par wapas jane ke liye Link */}
        <Link to="/" className="text-accent hover:underline">
          ← Back to Home
        </Link>

        {/* Error message display */}
        <p className="text-accent mt-4">
          {errorMsg || "Recipe not found."}
        </p>

      </main>
    );
  }


  // MAIN UI
  // Jab data successfully aa jaye tab recipe details display hongi
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">

      {/* Home page par navigation */}
      <Link
        to="/"
        className="text-accent hover:underline inline-flex items-center gap-1 mb-6"
      >
        ← Back to Home
      </Link>


      {/* Recipe image aur basic information ka container */}
      <div className="flex flex-col md:flex-row gap-8 mb-8">

        {/* API se recipe ki image display karna */}
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full md:w-1/2 h-80 object-cover rounded-md border border-border"
        />


        {/* Recipe ki basic details */}
        <div className="md:w-1/2 flex flex-col justify-center">

          {/* Recipe ka name */}
          <h1 className="font-serif text-3xl font-bold text-text mb-2">
            {recipe.name}
          </h1>

          {/* Recipe ka cuisine aur difficulty level */}
          <p className="text-muted mb-4">
            {recipe.cuisine} - {recipe.difficulty}
          </p>


          {/* Recipe ki rating aur reviews */}
          <div className="flex items-center gap-1 mb-4 font-medium">
            ⭐ {recipe.rating} ({recipe.reviewCount} reviews)
          </div>


          {/* Recipe ki timing aur nutritional information */}
          <div className="grid grid-cols-2 gap-2 text-sm border-t border-border pt-4 mb-4">

            {/* Preparation time */}
            <p>
              <strong>Prep time:</strong> {recipe.prepTimeMinutes} mins
            </p>

            {/* Cooking time */}
            <p>
              <strong>Cook time:</strong> {recipe.cookTimeMinutes} mins
            </p>

            {/* Kitne logon ke liye recipe hai */}
            <p>
              <strong>Servings:</strong> {recipe.servings}
            </p>

            {/* Har serving ki calories */}
            <p>
              <strong>Calories:</strong> {recipe.caloriesPerServing} kcal
            </p>

          </div>


          {/* Meal type array ko string mein convert karke display kiya */}
          {/* Optional chaining se undefined error avoid hota hai */}
          <p className="text-sm text-muted mb-2">
            <strong>Meal Type:</strong>{" "}
            {recipe.mealType?.join(", ")}
          </p>


          {/* Recipe ke tags display kiye */}
          <p className="text-sm text-muted">
            <strong>Tags:</strong>{" "}
            {recipe.tags?.join(", ")}
          </p>

        </div>
      </div>


      {/* Ingredients aur Instructions ke liye 2-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-8">


        {/* INGREDIENTS SECTION */}
        <div>

          <h2 className="font-serif text-xl font-bold mb-4">
            Ingredients
          </h2>

          {/* Ingredients array par map lagakar list create ki */}
          <ul className="list-disc pl-5 space-y-1">

            {recipe.ingredients?.map((item, index) => (

              // Har ingredient ke liye ek li element
              // key React ko list items identify karne mein help karti hai
              <li key={index}>{item}</li>

            ))}

          </ul>
        </div>


        {/* INSTRUCTIONS SECTION */}
        <div>

          <h2 className="font-serif text-xl font-bold mb-4">
            Instructions
          </h2>

          {/* Instructions ko ordered list mein display kiya */}
          <ol className="list-decimal pl-5 space-y-2">

            {/* Har cooking step ko map se display kiya */}
            {recipe.instructions?.map((step, index) => (

              // Har instruction ke liye separate list item
              <li key={index}>{step}</li>

            ))}

          </ol>
        </div>

      </div>

    </main>
  );
}

// Component ko doosri files mein use karne ke liye export kiya
export default RecipeDetail;
