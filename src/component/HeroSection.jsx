import React from 'react'
import styles from "./HeroSection.module.css"
const HeroSection = () => {
  return (
      <div className={styles.bodyMainContainer}>

        

          <div className={styles.bodyOneContainer}>
            <h1>ShopSphere</h1>
            <p>Welcome to our store, where quality meets style at the best prices. We bring you carefully selected products designed to add comfort, value, and elegance to your everyday life  !</p>
          </div>
          <div className={styles.bodyTwoContainer}>
            <img src="src/project-img/e-commerce_logo-removebg-preview.png" alt="" />
          </div>
         
        </div>
  )
}

export default HeroSection