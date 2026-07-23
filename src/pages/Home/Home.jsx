import React, { useEffect, useState } from "react";
import Topbar from "../../components/Topbar/Topbar";
import { Outlet } from "react-router-dom";
import Banner from "../../components/Banner/Banner";
import { getProducts } from "../../services/productsService";
import MostSales from "../../components/MostSales/MostSales";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await getProducts();
        setProducts(products);
        console.log(products);
      } catch (error) {
        console.error(error);
      }
    };

    loadProducts();
  }, []);

  return (
    <>
      <Banner />
      <MostSales products={products} />
    </>
  );
};

export default Home;
