import React from "react";
import logo from "/public/LFnome.png";
import styles from "./Topbar.module.css";
import { FaSearch, FaUser } from 'react-icons/fa'
import { Link } from "react-router-dom";

const Topbar = () => {
  return (
    <header className={styles.topbar}>
      <div className={styles.topbarContent}>
        <Link to="/">
          <img className={styles.logo} src={logo} alt="Lilian Flores" />
        </Link>

        <div className={styles.searchBarContainer}>
          <input className={styles.searchInput} type="text" placeholder="Procurar..." />
          <FaSearch className={styles.searchIcon} />
        </div>

        <Link className={styles.accountLink} to="/login">
          <button className={styles.userButton}>
            <FaUser className={styles.userIcon} />
            Entrar
          </button>
        </Link>


      </div>
    </header>
  );
};

export default Topbar;
