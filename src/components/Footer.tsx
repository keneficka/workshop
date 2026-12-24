import styles from "./Footer.module.css"
export default function Footer() {
    return (
        <div className={styles.footerWrapper}>
            <div className={styles.footerInner}>
                <div className={styles.footerLeft}>
                    © 2026 Andrew Kenefick · The Village Dev
                </div>
                <div className={styles.footerRight}>
                    <a href="mailto:andy@thevillage.dev">Email</a> · <a href="https://github.com/keneficka" target="_blank">GitHub</a> · <a href="https://www.linkedin.com/in/andrew-kenefick-847575207" target="_blank">LinkedIn</a> · <a href="#top">Back to Top ↑</a>
                </div>
            </div>
        </div>
    )
}