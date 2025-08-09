import { AppBar, Toolbar, Typography, InputBase, MenuItem, Select } from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";

export default function Navbar({ searchQuery, setSearchQuery, category, setCategory }) {
  const Search = styled("div")(({ theme }) => ({
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    "&:hover": { backgroundColor: alpha(theme.palette.common.white, 0.25) },
    marginLeft: 0,
    width: "100%",
    [theme.breakpoints.up("sm")]: { marginLeft: theme.spacing(1), width: "auto" },
  }));

  const SearchIconWrapper = styled("div")(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }));

  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: "inherit",
    "& .MuiInputBase-input": {
      padding: theme.spacing(1, 1, 1, 0),
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create("width"),
      width: "100%",
      [theme.breakpoints.up("sm")]: { width: "20ch", "&:focus": { width: "30ch" } },
    },
  }));

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
          Recipe Book
        </Typography>

        {/* Search Box */}
        <Search>
          <SearchIconWrapper><SearchIcon /></SearchIconWrapper>
          <StyledInputBase
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Search>

        {/* Category Filter */}
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          sx={{ marginLeft: 2, color: "white" }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="vegan">Vegan</MenuItem>
          <MenuItem value="dessert">Dessert</MenuItem>
          <MenuItem value="breakfast">Breakfast</MenuItem>
        </Select>
      </Toolbar>
    </AppBar>
  );
}
