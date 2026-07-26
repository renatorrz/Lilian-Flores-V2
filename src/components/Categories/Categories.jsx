import React from "react";
import styles from "./Categories.module.css";
import { register } from "swiper/element/bundle";
register();
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import ProductCard from "../ProductCard/ProductCard";

const Categories = ({ category, products }) => {
  return (
    <div className={styles.categories}>
      <div className={styles.categoryContent}>
        <div className={styles.categoryHeader}>
          <h2 className={styles.categoryTitle}>{category}</h2>
        </div>
        <div>
          <Swiper
            slidesPerView={5}
            spaceBetween={3}
            navigation
            breakpoints={{
              0: {
                slidesPerView: 1.5,
              },
              600: {
                slidesPerView: 2,
              },
              900: {
                slidesPerView: 3,
              },
              1200: {
                slidesPerView: 5,
              },
            }}
          >
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <SwiperSlide key={product.id}>
                  <Link
                    className={styles.productLink}
                    to={`/product/${product.slug}`}
                  >
                    <ProductCard product={product} />
                  </Link>
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Categories;
