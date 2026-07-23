import React from 'react'
import styles from './ProductCard.module.css'

const ProductCard = ({ product }) => {
  return (
    <div className={styles.productCard}>
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.title} />
      </div>

      <div className={styles.productInfo}>
        <h2 className={styles.productTitle}>{product.title}</h2>
        <div className={styles.prices}>
          {product.oldPrice && (
            <p className={styles.oldPrice}>De: <span>R$ {product.oldPrice.toFixed(2)}</span></p>
          )}
          <p className={styles.newPrice}>Por: R$ {product.price.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}

export default ProductCard