import React, { useState, useEffect } from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
} from "@mui/material";
import ProductCard from "../components/ProductCard";
import { products as productsApi } from "../services/api";

const sortOptions = [
  { value: "default", label: "Default" },
  { value: "priceHighToLow", label: "Price: High to Low" },
  { value: "priceLowToHigh", label: "Price: Low to High" },
  { value: "newest", label: "Newest" },
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      const response = await productsApi.getCategories();
      setCategories(["all", ...response.data]);
    } catch (err) {
      setError("Failed to load categories");
      console.error("Error fetching categories:", err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productsApi.getAll(
        selectedCategory === "all" ? "" : selectedCategory
      );
      setProducts(response.data);
      setError("");
    } catch (err) {
      setError("Failed to load products");
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (event, newCategory) => {
    if (newCategory !== null) {
      setSelectedCategory(newCategory);
    }
  };

  const handleSortChange = (event) => {
    const value = event.target.value;
    setSortBy(value);

    let sortedProducts = [...products];
    switch (value) {
      case "priceHighToLow":
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case "priceLowToHigh":
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case "newest":
        sortedProducts.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        break;
      default:
        // Reset to original order
        fetchProducts();
        return;
    }
    setProducts(sortedProducts);
  };

  const handleEdit = (product) => {
    // Handle edit in admin dashboard
    console.log("Edit product:", product);
  };

  const handleDelete = async (productId) => {
    try {
      await productsApi.delete(productId);
      fetchProducts(); // Refresh the list
    } catch (err) {
      setError("Failed to delete product");
      console.error("Error deleting product:", err);
    }
  };

  if (loading) {
    return (
      <Container>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Typography color="error">{error}</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <ToggleButtonGroup
          value={selectedCategory}
          exclusive
          onChange={handleCategoryChange}
          aria-label="category"
          sx={{ mb: 3 }}
        >
          {categories.map((category) => (
            <ToggleButton key={category} value={category} aria-label={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="sort-select-label">Sort By</InputLabel>
          <Select
            labelId="sort-select-label"
            value={sortBy}
            label="Sort By"
            onChange={handleSortChange}
          >
            {sortOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4}>
            <ProductCard
              product={product}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;
