import React from 'react'
import Topbar from '../components/Topbar/Topbar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer/Footer'
import styles from './MainLayout.module.css'

const MainLayout = () => {
  return (
    <div className={styles.mainLayout}>
      <Topbar />
      <div className={styles.mainContent}>
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default MainLayout