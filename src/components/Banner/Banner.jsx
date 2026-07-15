import React from 'react'
import styles from './Banner.module.css'
import banner from '/public/banner-image.jpg'

const Banner = () => {
  return (
    <section className={styles.banner}>
      <img className={styles.bannerImage} src={banner} alt="" />
      <div className={styles.overlay}></div>

      <div className={styles.bannerContent}>
        <h1>Bem-vindo à Lilian Flores</h1>
        <p>Flores e presentes para quem você ama</p>
      </div>

    </section>
  )
}

export default Banner