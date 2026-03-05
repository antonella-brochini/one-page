"use client";

import Image from "next/image";
import styles from "./Upcoming.module.css";
import { FaTwitch, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const row: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const leftCard: Variants = {
  hidden: {
    opacity: 0,
    x: -80,
    filter: "blur(6px)"
  },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20
    }
  }
};

const centerBlock: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 22
    }
  }
};

const rightCard: Variants = {
  hidden: {
    opacity: 0,
    x: 80,
    filter: "blur(6px)"
  },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20
    }
  }
};
type Match = {
  leftTeam: { name: string; logo: string; alt: string; meta: string };
  rightTeam: { name: string; logo: string; alt: string; meta: string };
  time: { label: string; dateTime: string };
  date: { label: string; dateTime: string };
  links?: { youtube?: string; twitch?: string };
};

const matches: Match[] = [
  {
    leftTeam: {
      name: "Purple Death Cadets",
      logo: "/images/team-logo-1.png",
      alt: "Purple Death Cadets",
      meta: "Group 04 | Match 06th",
    },
    rightTeam: {
      name: "Trigger Brain Squad",
      logo: "/images/team-logo-2.png",
      alt: "Trigger Brain Squad",
      meta: "Group 04 | Match 06th",
    },
    time: { label: "10:00", dateTime: "10:00" },
    date: { label: "25TH May 2024", dateTime: "2024-05-25" },
    links: { youtube: "#", twitch: "#" },
  },
  {
    leftTeam: {
      name: "The Black Hat Hackers",
      logo: "/images/team-logo-3.png",
      alt: "The Black Hat Hackers",
      meta: "Group 05 | Match 02nd",
    },
    rightTeam: {
      name: "Your Worst Nightmare",
      logo: "/images/team-logo-4.png",
      alt: "Your Worst Nightmare",
      meta: "Group 05 | Match 02nd",
    },
    time: { label: "12:30", dateTime: "12:30" },
    date: { label: "10TH Jan 2024", dateTime: "2024-01-10" },
    links: { youtube: "#", twitch: "#" },
  },
  {
    leftTeam: {
      name: "Witches And Quizards",
      logo: "/images/team-logo-5.png",
      alt: "Witches And Quizards",
      meta: "Group 02 | Match 03rd",
    },
    rightTeam: {
      name: "Resting Bitch Faces",
      logo: "/images/team-logo-6.png",
      alt: "Resting Bitch Faces",
      meta: "Group 02 | Match 03rd",
    },
    time: { label: "04:20", dateTime: "04:20" },
    date: { label: "15th Dec 2024", dateTime: "2024-12-15" },
    links: { youtube: "#", twitch: "#" },
  },
];

export default function Upcoming() {
  return (
    <section
      id="tournament"
      className={styles.section}
      aria-labelledby="upcoming-label"
    >
      <div className="container">
        <p className={styles.sectionSubtitle} id="upcoming-label">
          Upcoming Matches
        </p>

        <h2 className={styles.sectionTitle}>
          Battles Extreme <br /> Masters{" "}
          <span className={styles.span}>Tournament</span>
        </h2>

        <p className={styles.sectionText}>
          Our success in creating business solutions is due in large part to our
          talented and highly committed team.
        </p>

        <ol className={styles.list}>
          {matches.map((m, i) => (
            <motion.li
              key={i}
              className={styles.item}
              variants={row}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
            >
              {/* LEFT */}
              <motion.div className={`${styles.teamCard} ${styles.left}`} variants={leftCard}>
                <Image
                  src={m.leftTeam.logo}
                  width={86}
                  height={81}
                  alt={m.leftTeam.alt}
                  className={styles.cardBanner}
                />
                <h3 className={styles.cardTitle}>{m.leftTeam.name}</h3>
                <div className={styles.cardMeta}>{m.leftTeam.meta}</div>
              </motion.div>

              {/* CENTER */}
              <motion.div className={styles.timeBlock} variants={centerBlock}>
                <time className={styles.time} dateTime={m.time.dateTime}>
                  {m.time.label}
                </time>

                <time className={styles.date} dateTime={m.date.dateTime}>
                  {m.date.label}
                </time>

                <div className={styles.socialWrapper}>
                  <a
                    href={m.links?.youtube ?? "#"}
                    className={styles.socialLink}
                    aria-label="YouTube"
                  >
                    <FaYoutube />
                  </a>

                  <a
                    href={m.links?.twitch ?? "#"}
                    className={styles.socialLink}
                    aria-label="Twitch"
                  >
                    <FaTwitch />
                  </a>
                </div>
              </motion.div>

              {/* RIGHT */}
              <motion.div className={`${styles.teamCard} ${styles.right}`} variants={rightCard}>
                <Image
                  src={m.rightTeam.logo}
                  width={86}
                  height={81}
                  alt={m.rightTeam.alt}
                  className={styles.cardBanner}
                />
                <h3 className={styles.cardTitle}>{m.rightTeam.name}</h3>
                <div className={styles.cardMeta}>{m.rightTeam.meta}</div>
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}