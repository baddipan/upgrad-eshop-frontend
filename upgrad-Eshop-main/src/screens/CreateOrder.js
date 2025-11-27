import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Container, Typography } from "@mui/material";
import OrderStepper from "../components/OrderStepper";

const CreateOrder = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  if (!product) {
    return (
      <Container>
        <Typography color="error">
          No product selected. Please select a product to order.
        </Typography>
      </Container>
    );
  }

  const handleOrderComplete = () => {
    // Show success message and redirect to home
    alert("Order placed successfully!");
    navigate("/");
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Place Order
      </Typography>
      <OrderStepper product={product} onOrderComplete={handleOrderComplete} />
    </Container>
  );
};

export default CreateOrder;
