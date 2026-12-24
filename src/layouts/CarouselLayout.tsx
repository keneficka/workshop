import type { ReactNode } from "react";
import { Children, useState } from "react";
import styles from "./CarouselLayout.module.css"

interface LayoutProps {
    children: ReactNode
}

export default function CarouselLayout({ children }: LayoutProps) {
    const [index, setIndex] = useState(0);
    const carouselItems = Children.toArray(children);

    function onPrev() {
        if (index == 0) {
            setIndex(carouselItems.length - 1)
        } else {
            let currentIndex = index;
            setIndex(currentIndex - 1);
        }
    }

    function onNext() {
        if (index == (carouselItems.length - 1)) {
            setIndex(0)
        } else {
            let currentIndex = index;
            setIndex(currentIndex + 1);
        }
    }

    return (
        <div>
            {carouselItems[index]}

            <div className={styles.buttonRow}>
                <button onClick={onPrev} className={styles.button}>prev</button>
                <button onClick={onNext} className={styles.button}>next</button>
            </div>
        </div>
    )
}