import React from "react";
import styles from "./MostSales.module.css";
import ProductCard from "../ProductCard/ProductCard";
import  { FaFire } from 'react-icons/fa'
import { Link } from "react-router-dom";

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
            return (
              <Link className={styles.productLink} to={`/product/${product.slug}`}>
                <ProductCard key={product.id} product={product} />
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default MostSales;
