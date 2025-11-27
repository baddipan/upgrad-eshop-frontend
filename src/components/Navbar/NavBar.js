import React, { useContext, useState } from "react";
import { AppBar, Toolbar, Button, TextField } from "@material-ui/core";
import ShoppingCartIcon from "@material-ui/icons/ShoppingCart";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../common/AuthContext";



const NavBar = () => {
  const { user, isAdmin, logout } = useContext(AuthContext);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/products?search=${query}`);
    }
  };

  return (
    <AppBar position="static" style={{ padding: "10px" }}>
      <Toolbar>

        {/* Logo */}
        <ShoppingCartIcon style={{ marginRight: "10px" }} />
        <Button color="inherit" component={Link} to="/">
          upGrad Eshop
        </Button>

        {/* If NOT logged in */}
        {!user && (
          <>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>
            <Button color="inherit" component={Link} to="/signup">
              Signup
            </Button>
          </>
        )}

        {/* If logged in */}
        {user && (
          <>
            {/* Search Bar */}
            <TextField
              placeholder="Search products"
              variant="outlined"
              size="small"
              style={{ background: "white", marginLeft: "20px" }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearch}
            />

            {/* Home */}
            <Button color="inherit" component={Link} to="/products">
              Home
            </Button>

            {/* Admin Link */}
            {isAdmin && (
              <Button color="inherit" component={Link} to="/add-product">
                Add Products
              </Button>
            )}

            {/* Logout */}
            <Button color="inherit" onClick={logout}>
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
