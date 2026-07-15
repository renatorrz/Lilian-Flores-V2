import React from 'react'
import styles from './Footer.module.css'
import { FaWhatsapp, FaInstagram } from "react-icons/fa";


const Footer = () => {
  return (
    <div className={styles.footer}>
      <div className={styles.store}>
        <p>&copy; 2026 Lilian Flores. Todos os direitos reservados.</p>
        <div className={styles.social}>
          <a href="https://wa.me/5521976397274" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
          <a href="https://www.instagram.com/lilianflores90/" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
        </div>
        <div className={styles.developer}>
          <p>Desenvolvido por </p>
          <a href="https://www.instagram.com/renatorzanco/">Renato Zanco <FaInstagram /></a>
        </div>
      </div>
    </div>
  )
}

export default Footer