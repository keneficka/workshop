import Layout from "../layouts/MainLayout"
import styles from "./Hero.module.css"

interface heroProps {
    title: string;
    subtitle: string;
}

export default function Hero({ title, subtitle }: heroProps) {
    return (
        <div className={styles.hero}>
            <Layout>
                <h1 className={styles.title}>{title}</h1>
                <h2 className={styles.subTitle}>{subtitle}</h2>
            </Layout>
        </div>
    )
}