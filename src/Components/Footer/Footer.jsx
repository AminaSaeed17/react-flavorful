import React from 'react'
import styles  from './Footer.module.css'


export default function Footer() {
    return (
      <>
        <div className={`${styles.cont}`}>
          <p>Copyright © 2025 Flavorful,</p>
          <div className={styles.social}>
            <i class="fa-brands fa-facebook"></i>
            <i class="fa-brands fa-instagram"></i>
            <i class="fa-brands fa-twitter"></i>
            <i class="fa-brands fa-youtube"></i>
          </div>
        </div>
      </>
    );
}
