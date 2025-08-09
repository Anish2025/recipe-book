import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ReactStars from "react-rating-stars-component";
import { Container, Typography, List, ListItem } from "@mui/material";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    axios
      .get(`https://api.spoonacular.com/recipes/${id}/information?apiKey=${process.env.REACT_APP_API_KEY}`)
      .then(res => setRecipe(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!recipe) return <p>Loading...</p>;

  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h4">{recipe.title}</Typography>
      <img src={recipe.image} alt={recipe.title} style={{ maxWidth: "100%", borderRadius: "10px" }} />

      <Typography variant="h5" sx={{ mt: 2 }}>Ingredients</Typography>
      <List>
        {recipe.extendedIngredients.map(ing => (
          <ListItem key={ing.id}>{ing.original}</ListItem>
        ))}
      </List>

      <Typography variant="h5">Instructions</Typography>
      <div dangerouslySetInnerHTML={{ __html: recipe.instructions }} />

      <Typography variant="h6" sx={{ mt: 3 }}>Rate this recipe</Typography>
      <ReactStars
        count={5}
        size={30}
        value={rating}
        onChange={(newRating) => setRating(newRating)}
        activeColor="#ffd700"
      />
    </Container>
  );
}
