import React from "react";
import logo from "/public/LFnome.png";
import styles from "./SimpleTopbar.module.css";
import { FaSearch } from 'react-icons/fa'
import { Link } from "react-router-dom";

const SimpleTopbar = () => {
  return (
    <header className={styles.topbar}>
      <div className={styles.topbarContent}>
        <Link className={styles.logoLink} to="/">
          <img className={styles.logo} src={logo} alt="Lilian Flores" />
          <p>Voltar para a página inicial</p>
        </Link>
      </div>
    </header>
  );
};

export default SimpleTopbar;
