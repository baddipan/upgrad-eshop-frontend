import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Grid,
  Typography,
  Button,
  Box,
  Paper,
  Chip,
  Alert,
} from "@mui/material";
import { products as productsApi } from "../services/api";
import authService from "../services/auth";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const isAuthenticated = authService.isAuthenticated();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await productsApi.getById(id);
      setProduct(response.data);
      setError("");
    } catch (err) {
      setError("Failed to load product details");
      console.error("Error fetching product:", err);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    navigate("/order", { state: { product } });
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

  if (!product) {
    return (
      <Container>
        <Typography>Product not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <img
              src={product.imageUrl}
              alt={product.name}
              style={{
                width: "100%",
                height: "auto",
                maxHeight: "500px",
                objectFit: "contain",
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{ height: "100%", display: "flex", flexDirection: "column" }}
            >
              <Typography variant="h4" component="h1" gutterBottom>
                {product.name}
              </Typography>

              <Chip
                label={product.category}
                color="primary"
                sx={{ alignSelf: "flex-start", mb: 2 }}
              />

              <Typography variant="h5" color="primary" sx={{ mb: 2 }}>
                ₹{product.price}
              </Typography>

              <Typography variant="body1" sx={{ mb: 3 }} color="text.secondary">
                {product.description}
              </Typography>

              {!isAuthenticated && (
                <Alert severity="info" sx={{ mb: 2 }}>
                  Please login to place an order
                </Alert>
              )}

              <Button
                variant="contained"
                size="large"
                onClick={handlePlaceOrder}
                sx={{ mt: "auto" }}
              >
                PLACE ORDER
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ProductDetails;
