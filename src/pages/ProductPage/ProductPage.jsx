import React, { useState, useEffect } from "react";
import styles from "./ProductPage.module.css";
import { useParams } from "react-router-dom";
import { getProductBySlug } from "../../services/productsService";

const ProductPage = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState();

  console.log(slug);

  useEffect(() => {
    const fetchProduct = async () => {
      const product = await getProductBySlug(slug);
      setProduct(product);
    };

    fetchProduct();
  }, [slug]);

  if (!product) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className={styles.productPage}>
      <h1>Product Page</h1>
      <p>Product ID: {product.id}</p>
      <p>Product name: {product.title}</p>
    </div>
  );
};

export default ProductPage;
