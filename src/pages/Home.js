import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";

function Home({ searchQuery, category }) {
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const fetchRecipes = () => {
    let url = `https://api.spoonacular.com/recipes/complexSearch?number=12&addRecipeInformation=true&apiKey=${process.env.REACT_APP_API_KEY}`;
    if (searchQuery) url += `&query=${searchQuery}`;
    if (category) url += `&diet=${category}`;

    axios
      .get(url)
      .then((res) => setRecipes(res.data.results))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchRecipes();
  }, [searchQuery, category]);

  const toggleFavorite = (recipe) => {
    let updated = [...favorites];
    if (favorites.some((f) => f.id === recipe.id)) {
      updated = updated.filter((f) => f.id !== recipe.id);
    } else {
      updated.push(recipe);
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <Grid container spacing={3} sx={{ p: 3 }}>
      {recipes.map((recipe) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={recipe.id}>
          <Card
            sx={{
              height: 320, // fixed total height
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderRadius: 3,
              boxShadow: 3,
              transition: "transform 0.2s ease-in-out",
              "&:hover": { transform: "scale(1.05)", boxShadow: 6 }
            }}
          >
            <Link
              to={`/recipe/${recipe.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <CardMedia
                component="img"
                height="180" // fixed image height
                image={recipe.image}
                alt={recipe.title}
                sx={{ objectFit: "cover" }}
              />
              <CardContent
                sx={{
                  minHeight: 60,
                  maxHeight: 60,
                  overflow: "hidden"
                }}
              >
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  noWrap
                  sx={{ textOverflow: "ellipsis", overflow: "hidden" }}
                >
                  {recipe.title}
                </Typography>
              </CardContent>
            </Link>
            <IconButton
              onClick={() => toggleFavorite(recipe)}
              color={
                favorites.some((f) => f.id === recipe.id) ? "error" : "default"
              }
              sx={{ ml: 1, mb: 1 }}
            >
              <FavoriteIcon />
            </IconButton>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default Home;
