import React from "react"
import styles from "./MainLayout.module.css"

interface LayoutProps {
    children: React.ReactNode;
}

export default function MainLayout({ children }: LayoutProps) {
    return (
        <div className={styles.centerLayout}>
            {children}
        </div>
    )
}