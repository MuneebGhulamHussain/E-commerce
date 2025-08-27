import React from 'react'
import { Container } from 'react-bootstrap'
import styles from "./AboutComp.module.css"
const AboutComp = () => {
  return (
    <>
           <Container className={styles.mainParent}>
                <main className={`${styles.secondMainParent}    `}>
                    <div className={`${styles.sideOne} `}>


                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>1. A structured collection of products with images, prices, and details to help customers choose easily.24/7 assistance through chat, email, or helpline.</p>
                        </div>
                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>2. Simple navigation and clean design that makes browsing and shopping smooth.24/7 assistance through chat, email, or helpline.</p>
                        </div>
                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>3. Multiple safe methods like cards, PayPal, and wallets with strong encryption.24/7 assistance through chat, email, or helpline.</p>
                        </div>
                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>4. A design that adjusts perfectly on smartphones, tablets, and desktops.24/7 assistance through chat, email, or helpline.</p>
                        </div>
                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>5. Quick search with filters like price, brand, or category for easy product discovery.24/7 assistance through chat, email, or helpline.</p>
                        </div>


                    </div>




                    <div className={styles.sideCenter}>
                        <img src="src/project-img/about-img.jpg" alt="" />
                    </div>


                    <div className={styles.sideThree}>
                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>6. Offers a variety of categories like fashion, electronics, and home essentials in one place.24/7 assistance through chat, email, or helpline.</p>
                        </div>
                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>7. Simple navigation and clean design that makes browsing and shopping smooth.Customers can shop anytime, anywhere with just a few clicks.</p>
                        </div>
                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>8. Multiple safe methods like cards, PayPal, and wallets with strong encryption.Multiple payment options with safe and encrypted transactions.</p>
                        </div>
                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>9. 24/7 assistance through chat, email, or helpline.A design that adjusts perfectly on smartphones, tablets, and desktops.</p>
                        </div>
                        <div className={`${styles.infoOne} ${styles.scaleincenter} `}>
                            <p>10. Quick and reliable shipping with easy return policies.Quick search with filters like price, brand, or category for easy product discovery.</p>
                        </div>
                    </div>
               </main>
           </Container>
    </>
  )
}

export default AboutComp