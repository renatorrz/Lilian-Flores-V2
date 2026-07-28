import React, { useState, useEffect } from "react";
import styles from "./ProductPage.module.css";
import { useParams } from "react-router-dom";

// Icons import
import { FaCheck, FaCheckCircle, FaCreditCard } from "react-icons/fa";
import { CgUnavailable } from "react-icons/cg";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { FaPix } from "react-icons/fa6";

// Service imports
import { getProductBySlug } from "../../services/productsService";

// Swiper imports
import { register } from "swiper/element/bundle";
register();
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { Swiper, SwiperSlide } from "swiper/react";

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
      <div className={styles.productContent}>
        <div className={styles.productGallery}>
          <Swiper slidesPerView={1} navigation>
            {product.images.map((image, index) => (
              <SwiperSlide className={styles.swiperSlide} key={index}>
                <img src={image} alt={product.title} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className={styles.productInfo}>
          <h1 className={styles.productTitle}>{product.title}</h1>

          {product.available ? (
            <p className={styles.productAvailable}>
              <FaCheckCircle className={styles.availableIcon} /> Disponível
            </p>
          ) : (
            <p className={styles.productUnavailable}>
              <CgUnavailable className={styles.unavailableIcon} /> Indisponível
            </p>
          )}

          <p className={styles.productDescription}>{product.description}</p>

          {product.features && (
            <ul className={styles.productFeatures}>
              <p>Características:</p>
              {product.features.map((feature, index) => (
                <li key={index}>
                  <FaCheck className={styles.featureIcon} /> {feature}
                </li>
              ))}
            </ul>
          )}

          <div className={styles.paymentContainer}>
            <div className={styles.productPrice}>
              {product.oldPrice && (
                <span className={styles.oldPrice}>
                  R${product.oldPrice.toFixed(2)}
                </span>
              )}
              <span className={styles.currentPrice}>
                R${product.price.toFixed(2)}
              </span>
            </div>
            
            <p className={styles.paymentText}>
              <IoShieldCheckmarkOutline className={styles.paymentIcon} />
              Compra Segura
            </p>

            <div className={styles.paymentOptions}>
              <div className={styles.paymentOption}>
                <FaPix />
                <p className={styles.paymentText}>PIX</p>
              </div>
              <div className={styles.paymentOption}>
                <FaCreditCard />
                <p className={styles.paymentText}>Cartão de Crédito</p>
              </div>
            </div>

            <div className={styles.actions}>
              <button className={styles.buyButton}>Comprar Agora</button>
              <button className={styles.addToCartButton}>Adicionar ao Carrinho</button>
            </div>
          </div>
        </div>

        {/* <div className={styles.productActions}>

          </div> */}
      </div>
    </div>
  );
};

export default ProductPage;
