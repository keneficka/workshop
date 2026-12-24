import type { ReactNode } from "react"
import styles from './LeftCardLayout.module.css'

interface LayoutProps {
    children: ReactNode
}

export default function LeftCardLayout({ children }: LayoutProps) {
    return (
        <div className={styles.leftCard}>
            {children}
        </div>
    )
}