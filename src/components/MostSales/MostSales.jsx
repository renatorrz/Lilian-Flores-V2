import React from "react";
import styles from "./MostSales.module.css";
import ProductCard from "../ProductCard/ProductCard";
import  { FaFire } from 'react-icons/fa'

const MostSales = ({ products }) => {
  return (
    <div className={styles.mostSales}>
      <div className={styles.header}>
        <h2>
          <FaFire className={styles.fireIcon} /> Produtos mais vendidos
        </h2>
        <p>Confira nossos produtos mais populares!</p>
      </div>
      <div className={styles.productsList}>
        {products
          .filter((product) => {
            return product.mostSales === true;
          })
          .map((product) => {
            return <ProductCard key={product.id} product={product} />;
          })}
      </div>
    </div>
  );
};

export default MostSales;
