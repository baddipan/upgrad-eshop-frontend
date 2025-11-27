import React, { useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Box,
  Paper,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import {
  addresses as addressesApi,
  orders as ordersApi,
} from "../services/api";

const steps = ["Review Product", "Select Address", "Confirm Order"];

const OrderStepper = ({ product, onOrderComplete }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({
    name: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    contactNumber: "",
  });
  const [error, setError] = useState("");

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleAddressChange = (event) => {
    setSelectedAddress(event.target.value);
  };

  const handleNewAddressChange = (event) => {
    const { name, value } = event.target;
    setNewAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddressSubmit = async () => {
    try {
      const response = await addressesApi.create(newAddress);
      setAddresses((prev) => [...prev, response.data]);
      setSelectedAddress(response.data.id);
      handleNext();
    } catch (err) {
      setError("Failed to save address");
    }
  };

  const handlePlaceOrder = async () => {
    try {
      await ordersApi.create({
        productId: product.id,
        addressId: selectedAddress,
        quantity: 1, // You can add quantity selection if needed
      });
      onOrderComplete();
    } catch (err) {
      setError("Failed to place order");
    }
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: "300px",
                    objectFit: "contain",
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h6">{product.name}</Typography>
                <Typography variant="body1" color="text.secondary">
                  {product.description}
                </Typography>
                <Typography variant="h6" color="primary" sx={{ mt: 2 }}>
                  ₹{product.price}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        );

      case 1:
        return (
          <Box>
            {addresses.length > 0 && (
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Select Address</InputLabel>
                <Select value={selectedAddress} onChange={handleAddressChange}>
                  {addresses.map((address) => (
                    <MenuItem key={address.id} value={address.id}>
                      {address.name} - {address.street}, {address.city}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}

            <Typography variant="h6" sx={{ mb: 2 }}>
              Add New Address
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={newAddress.name}
                  onChange={handleNewAddressChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Street Address"
                  name="street"
                  value={newAddress.street}
                  onChange={handleNewAddressChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="City"
                  name="city"
                  value={newAddress.city}
                  onChange={handleNewAddressChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="State"
                  name="state"
                  value={newAddress.state}
                  onChange={handleNewAddressChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="ZIP Code"
                  name="zipCode"
                  value={newAddress.zipCode}
                  onChange={handleNewAddressChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Contact Number"
                  name="contactNumber"
                  value={newAddress.contactNumber}
                  onChange={handleNewAddressChange}
                />
              </Grid>
            </Grid>
          </Box>
        );

      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="subtitle1">
                  Product: {product.name}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Price: ₹{product.price}
                </Typography>
              </Grid>
              {selectedAddress && (
                <Grid item xs={12}>
                  <Typography variant="subtitle1">Shipping Address:</Typography>
                  <Typography variant="body1" color="text.secondary">
                    {/* Display selected address details */}
                    {addresses.find((a) => a.id === selectedAddress)?.street}
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Box>
        );

      default:
        return "Unknown step";
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          {error}
        </Typography>
      )}

      <Box sx={{ mb: 4 }}>{getStepContent(activeStep)}</Box>

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        {activeStep !== 0 && (
          <Button onClick={handleBack} sx={{ mr: 1 }}>
            Back
          </Button>
        )}
        {activeStep === steps.length - 1 ? (
          <Button variant="contained" onClick={handlePlaceOrder}>
            Place Order
          </Button>
        ) : (
          <Button
            variant="contained"
            onClick={activeStep === 1 ? handleAddressSubmit : handleNext}
          >
            Next
          </Button>
        )}
      </Box>
    </Paper>
  );
};

export default OrderStepper;
