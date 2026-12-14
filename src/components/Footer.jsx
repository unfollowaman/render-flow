import { useEffect, useRef, useState } from "react";
import styles from "../styles/Home.module.css";
import useReveal from "../hooks/useReveal";

const FOOTER_BADGES = [
  "YOUR CODE STAYS ON YOUR DEVICE, ALWAYS",
  "ONE TOOL FOR HTML, MERMAID, AND LATEX",
  "NOTHING TO INSTALL, NOTHING TO CONFIGURE",
  "FROM CODE TO IMAGE FASTER THAN A PAGE REFRESH",
  "FREE, AND IT STAYS THAT WAY",
  "BUILT FOR PEOPLE WHO'D RATHER BE CODING",
];

function GitHubIcon() {
  return (
    <svg className={styles.footerSocialIcon} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.1.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.27-1.21-1.6-1.21-1.6-.99-.68.07-.67.07-.67 1.1.08 1.68 1.13 1.68 1.13.97 1.66 2.55 1.18 3.17.9.1-.7.38-1.18.69-1.45-2.42-.27-4.96-1.21-4.96-5.38 0-1.19.42-2.16 1.12-2.92-.11-.28-.49-1.39.11-2.89 0 0 .92-.29 3 1.12a10.4 10.4 0 0 1 5.46 0c2.08-1.41 3-1.12 3-1.12.6 1.5.22 2.61.11 2.89.7.76 1.12 1.73 1.12 2.92 0 4.18-2.55 5.1-4.98 5.37.39.34.74 1.01.74 2.04v3.02c0 .3.18.64.74.53A11 11 0 0 0 12 1.27Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg className={styles.footerSocialIcon} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function GmailIcon() {
  return (
    <svg className={styles.footerSocialIcon} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M2 6.5V18a1.5 1.5 0 0 0 1.5 1.5H6v-8.1L2 8.4V6.5Z" />
      <path fill="#34A853" d="M18 19.5h2.5A1.5 1.5 0 0 0 22 18V6.5L18 9.5v10Z" />
      <path fill="#FBBC05" d="M18 9.5V5l-6 4.5L6 5v4.5l6 4.5 6-4.5Z" />
      <path fill="#EA4335" d="M2 6.5 6 9.5V5l-1.4-1.05A1.6 1.6 0 0 0 2 5.23V6.5Zm20 0-4 3V5l1.4-1.05A1.6 1.6 0 0 1 22 5.23V6.5Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    label: "Github",
    href: "https://github.com/unfollowaman",
    Icon: GitHubIcon,
  },
  {
    label: "Twitter",
    href: "https://x.com/unfollowaman",
    Icon: TwitterIcon,
  },
  {
    label: "Gmail",
    href: "mailto:unfollowaman@gmail.com",
    Icon: GmailIcon,
  },
];

export function Footer() {
  const footerElementRef = useRef(null);
  const [footerRef, footerVisible] = useReveal({ threshold: 0.1 });
  const [isPaused, setIsPaused] = useState(true);

  useEffect(() => {
    const el = footerElementRef.current;
    if (!el || typeof window.IntersectionObserver !== "function") {
      setIsPaused(false);
      return;
    }

    let inView = false;
    const syncPaused = () => {
      setIsPaused(!inView || document.hidden);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPaused();
      },
      { threshold: 0 }
    );
    io.observe(el);

    document.addEventListener("visibilitychange", syncPaused);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", syncPaused);
    };
  }, []);

  return (
    <footer
      ref={footerElementRef}
      className={`${styles.footer}${isPaused ? ` ${styles.animationsPaused}` : ""}`}
    >
      <div className={styles.footerHighlightsWrapper}>
        <div className={styles.marqueeTrack}>
          {FOOTER_BADGES.map((badge, idx) => (
            <div key={`badge-1-${idx}`} className={styles.footerBadge}>
              <span className={styles.footerBadgeDot} />
              {badge}
            </div>
          ))}
        </div>
        <div className={styles.marqueeTrack}>
          {FOOTER_BADGES.map((badge, idx) => (
            <div key={`badge-2-${idx}`} className={styles.footerBadge}>
              <span className={styles.footerBadgeDot} />
              {badge}
            </div>
          ))}
        </div>
      </div>
      <div
        ref={footerRef}
        className={`${styles.footerSocialShell} reveal-group${footerVisible ? " is-visible" : ""}`}
      >
        <div className={styles.footerSocialRow} aria-label="Social links">
          {SOCIAL_LINKS.map(({ label, href, Icon }, idx) => (
            <a
              key={label}
              className={`${styles.footerSocialLink} neu-raised reveal-tile`}
              style={{ "--reveal-i": idx }}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noopener"}
              aria-label={
                href.startsWith("mailto:")
                  ? `${label} (opens email client)`
                  : `${label} (opens in a new tab)`
              }
            >
              <Icon />
              <span>{label}</span>
            </a>
          ))}
        </div>
        <div className={`${styles.footerHandle} reveal-tile`} style={{ "--reveal-i": 3 }}>
          @unfollowaman
        </div>
      </div>
    </footer>
  );
}
