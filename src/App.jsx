import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import Login from "./pages/Login";
import { Product } from "./pages/Product";
import { Brand } from "./pages/Brand";
import { Store } from "./pages/Store";
import { Category } from "./pages/Category";
import AuthRoute from "./components/AuthRoute"
import { B2B } from "./pages/B2B";
import { User } from "./pages/User";


function App() {
  return (
    <>
      <Routes>
        <Route path="/" Component={Login} />
        <Route Component={AuthRoute}>

        <Route path="/dashboard" Component={Dashboard} />
        <Route path="/products" Component={Product} />
        <Route path="/brands" Component={Brand} />
        <Route path="/categories" Component={Category} />
        <Route path="/b2b" Component={B2B} />
        <Route path="/user" Component={User} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
