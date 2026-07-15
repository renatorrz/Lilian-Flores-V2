import React from "react";
import logo from "/public/LFnome.png";
import styles from "./Topbar.module.css";
import { FaSearch } from 'react-icons/fa'

const Topbar = () => {
  return (
    <header className={styles.topbar}>
      <div className={styles.topbarContent}>

        <img className={styles.logo} src={logo} alt="Lilia Flores" />

        <div className={styles.searchBarContainer}>
          <input className={styles.searchInput} type="text" placeholder="Procurar..." />
          <FaSearch className={styles.searchIcon} />
        </div>


      </div>
    </header>
  );
};

export default Topbar;
