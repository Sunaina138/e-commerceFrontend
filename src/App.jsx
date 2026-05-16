import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

import NavBar from "./components/NavBar";
import ProductsList from "./components/ProductsList";

const App = () => {
  const [products, setproducts] = useState([]);

  const [category, setCategory] = useState("all");

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setproducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredProducts =
    category === "all"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <div>
      <NavBar setCategory={setCategory} />
      <ProductsList products={filteredProducts} />
    </div>
  );
};

export default App;
