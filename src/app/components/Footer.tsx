"use client";

import Image from "next/image";
import styles from "./Footer.module.css";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="container" id="contact">
      <div className={`${styles.footerTop} ${styles.section}`}>
        <div className={`${styles.container}`}>
          {/* Brand */}
          <div className={styles.footerBrand}>
            <a href="#home" className={styles.logo} aria-label="Home">
              <Image
                src="/images/logo.svg"
                width={150}
                height={73}
                alt="Unigine logo"
              />
            </a>

            <p className={styles.footerText}>
              Our success in creating business solutions is due in large part to
              our talented and highly committed team.
            </p>

            <ul className={styles.socialList} aria-label="Social links">
              <li >
                <a href="#" className={styles.socialLink} aria-label="Facebook">
                  <FaFacebook />
                </a>
              </li>
              <li>
                <a href="#" className={styles.socialLink} aria-label="Twitter">
                  <FaTwitter />
                </a>
              </li>
              <li>
                <a href="#" className={styles.socialLink} aria-label="Instagram">
                  <FaInstagram />
                </a>
              </li>
              <li>
                <a href="#" className={styles.socialLink} aria-label="YouTube">
                  <FaYoutube />
                </a>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className={styles.footerList}>
            <p className={`${styles.footerListTitle} ${styles.hasAfter}`}>
              Usefull Links
            </p>

            <ul className={styles.li}>
              <li><a href="#tournament" className={styles.footerLink}>Tournaments</a></li>
              <li><a href="#" className={styles.footerLink}>Help Center</a></li>
              <li><a href="#" className={styles.footerLink}>Privacy and Policy</a></li>
              <li><a href="#" className={styles.footerLink}>Terms of Use</a></li>
              <li><a href="#contact" className={styles.footerLink}>Contact Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.footerList}>
            <p className={`${styles.footerListTitle} ${styles.hasAfter}`}>
              Contact Us
            </p>

            <div className={styles.contactItem}>
              <span className={styles.span}>Location:</span>
              <address className={styles.contactLink}>
                153 Williamson Plaza, Maggieberg, MT 09514
              </address>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.span}>Join Us:</span>
              <a href="mailto:Info@unigine.com" className={styles.contactLink}>
                Info@unigine.com
              </a>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.span}>Phone:</span>
              <a href="tel:+12345678910" className={styles.contactLink}>
                +1 (234) 567-8910
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className={styles.footerList}>
            <p className={`${styles.footerListTitle} ${styles.hasAfter}`}>
              Newsletter Signup
            </p>

            <form className={styles.footerForm}>
              <input
                type="email"
                name="email_address"
                required
                placeholder="Your Email"
                autoComplete="off"
                className={styles.inputField}
              />

              <button type="submit" className={styles.btn}>
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}