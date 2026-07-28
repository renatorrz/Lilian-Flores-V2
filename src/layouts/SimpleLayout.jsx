import React from 'react'
import styles from './SimpleLayout.module.css'
import SimpleTopbar from '../components/SimpleTopbar/SimpleTopbar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer/Footer'

const SimpleLayout = () => {
  return (
    <div className={styles.simpleLayout}>
      <SimpleTopbar />
      <div className={styles.mainContent}>
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default SimpleLayout