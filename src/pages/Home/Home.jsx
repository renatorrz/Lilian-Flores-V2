import React, { useEffect, useState } from "react";
import Topbar from "../../components/Topbar/Topbar";
import { Outlet } from "react-router-dom";
import Banner from "../../components/Banner/Banner";
import { getProducts } from "../../services/productsService";
import MostSales from "../../components/MostSales/MostSales";
import Categories from "../../components/Categories/Categories";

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

  const categories = [...new Set(products.map(product => product.category))]

  return (
    <>
      <Banner />
      <MostSales products={products} />
      {categories.map(category => (
        <Categories key={category} category={category} products={products}/>
      ))}
    </>
  );
};

export default Home;
