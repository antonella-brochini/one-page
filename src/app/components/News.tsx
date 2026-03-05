"use client";

import Image from "next/image";
import styles from "./News.module.css";
import { FaCalendar } from "react-icons/fa";
import { IoPersonOutline } from "react-icons/io5";

type NewsItem = {
  img: string;
  tag: string;
  title: string;
  text: string;
  date: string;
  author: string;
};

const news: NewsItem[] = [
  {
    img: "/images/news-1.jpg",
    tag: "Business",
    title: "Innovative Business All Over The World.",
    text: "Financial experts support or help you to find out which way you can raise your funds more...",
    date: "Jan 01 2022",
    author: "Elliot Alderson",
  },
  {
    img: "/images/news-2.jpg",
    tag: "Startup",
    title: "How To Start Initiating An Startup In Few Days.",
    text: "Financial experts support or help you to find out which way you can raise your funds more...",
    date: "Jan 01 2022",
    author: "Elliot Alderson",
  },
  {
    img: "/images/news-3.jpg",
    tag: "Finance",
    title: "Financial Experts Support Help You To Find Out.",
    text: "Financial experts support or help you to find out which way you can raise your funds more...",
    date: "Jan 01 2022",
    author: "Elliot Alderson",
  },
];

export default function News() {
  return (
    <section className={styles.section} id="news" aria-label="our latest news">
      <div className="container">

        <p className={styles.sectionSubtitle}>
         {`What's On Our Mind`}
        </p>

        <h2 className={styles.sectionTitle}>
          News And <span className={styles.span}>Headlines</span>
        </h2>

        <p className={styles.sectionText}>
          Our success in creating business solutions is due in large part to our talented and highly committed team.
        </p>

        <ul className={styles.newsList}>
          {news.map((item, i) => (
            <li key={i}>

              <div className={styles.newsCard}>

                <figure className={styles.cardBanner}>
                  <img
                    src={item.img}
                    width={400}
                    height={200}
                    alt={item.title}
                    className={styles.img}
                  />
                </figure>

                <div className={styles.cardContent}>

                  <span className={styles.cardTag}>
                    {item.tag}
                  </span>

                  <ul className={styles.metaList}>

                    <li className={styles.metaItem}>
                      <FaCalendar />
                      <time>{item.date}</time>
                    </li>

                    <li className={styles.metaItem}>
                      <IoPersonOutline />
                      <span>{item.author}</span>
                    </li>

                  </ul>

                  <h3 className={styles.cardTitle}>
                    {item.title}
                  </h3>

                  <p className={styles.cardText}>
                    {item.text}
                  </p>

                  <a href="#" className={styles.readMore}>
                    Read More
                  </a>

                </div>

              </div>

            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}