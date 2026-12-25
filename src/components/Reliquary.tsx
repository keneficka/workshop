import React, { useState } from "react"
import MDCard from "./MDCard";
import { createContext, useContext } from "react";
import { type relic } from "../utils/interfaces";
import styles from './Reliquary.module.css'
import VillageCode from "./VillageCode";



interface reliquaryProps {
    relic: relic;
    children: React.ReactNode;
}

interface imageProps {
    index?: number;
}

type contextType = [
    relic,
    boolean,
    ((show:boolean) => void),
];

const RelicContext = createContext<contextType>([{} as relic, false, (() => {})]);

export function Reliquary({ relic, children }: reliquaryProps) {
    const [showGallery, setShow] = useState<boolean>(false);
    function setShowGallery(show: boolean) {
        setShow(show);
        // document.querySelector('html')?.classList.toggle('lockScroll')
        // document.querySelector('body')?.classList.toggle('lockScroll')
    }

    return (
        <RelicContext.Provider value={[relic, showGallery, setShowGallery]}>
            <div className={styles.wrapper}>
                { children }
            </div>
        </RelicContext.Provider>
    )
}

function ReliquaryImage({ index }: imageProps) {
    const [relic, _showGallery, setShowGallery] = useContext(RelicContext);
    let image: string | undefined;
    if (relic.gallery) {
        image = relic.gallery[0];
    } else if (index !== undefined && relic.carouselImages) {
        image = relic.carouselImages[index];
    } else {
        image = relic.mainImage;
    }

    function openGallery() {
        if (relic.gallery) {
            setShowGallery(true)
        }
    }

    return (
        <div className={`${styles.mainImage} ${relic.gallery ? styles.openGallery : ''}`} onClick={openGallery}>
            {relic.gallery && <h3 className={styles.galleryLabel}>Open<br/>Gallery</h3>}
            <img src={image} alt=""/>
        </div>
    )
}



function ReliquaryCode() {
    const [showCode, setShowCode] = useState<boolean>(false);
    const [relic, _showGallery, _setShowGallery] = useContext(RelicContext)
    const codeLength = relic?.codeBlock?.split(/\r\n|\r|\n/).length ?? 1;
    return (
        <div className={styles.viewcode}>
            <div className={styles.codeHeader}>
                <div className={styles.codeLeft}>
                    <h2>{relic?.codeTitle}</h2>
                    <span className={styles.space}> <span>|</span> <span>{relic?.language ?? 'JavaScript'}</span> <span>|</span> <span>{codeLength} {codeLength == 1 ? "line" : "lines"}</span></span>
                </div>
                <div className={styles.codeRight}>
                    {showCode &&<button className={styles.copyButton} onClick={(e) => copyCode(e, relic.codeBlock ?? '')}>Copy</button>}
                    <button className={styles.openButton} onClick={() => {setShowCode((prev) => !prev)}}>{showCode ? "Close Code ⬍" : "Open Code ⬍"}</button>

                </div>
            </div>
            <div className={`${styles.codeWrapper} ${showCode ? styles.show : ""}`}><div className={styles.codeInner}>
                <VillageCode language={relic?.language ?? 'JavaScript'} codeString={relic?.codeBlock ?? 'Code Missing'}/>
            </div></div>
        </div>
    )
}

function ReliquaryGallery() {
    const [relic, showGallery, setShowGallery] = useContext(RelicContext);
    const [currentImage, setCurrentImage] = useState(0)

    function closeGallery() {
        if (relic.gallery) {
            setShowGallery(false)
        }
    }

    function handlePrev(e: React.MouseEvent<HTMLDivElement>) {
        e.stopPropagation()
        let currentIndex = currentImage;
        currentIndex == 0 && relic.gallery ? setCurrentImage(relic.gallery.length - 1) : setCurrentImage(currentIndex - 1);
    }

    function handleNext(e: React.MouseEvent<HTMLDivElement>) {
        e.stopPropagation()
        let currentIndex = currentImage;
        currentIndex == (relic.gallery?.length ?? 0) - 1 ? setCurrentImage(0) : setCurrentImage(currentIndex + 1);
    }

    return (
        <div className={`${styles.galleryWrapper} ${showGallery ? styles.galleryVisible : ''}`} onClick={closeGallery}>
            <div onClick={(e) => {handlePrev(e)}} className={`${styles.arrow} ${styles.leftArrow} ${showGallery ? styles.arrowVisible : ''}`}>&lt;</div>
            <img src={relic.gallery?.[currentImage]} />
            <div onClick={(e) => {handleNext(e)}} className={`${styles.arrow} ${styles.rightArrow} ${showGallery ? styles.arrowVisible : ''}`}>&gt;</div>
        </div>
    )
}

async function copyCode(e: React.MouseEvent<HTMLButtonElement>, code: string) {
    try {
        const target = e.target as HTMLElement;
        await navigator.clipboard.writeText(code);
        target.textContent = "Copied";
        setTimeout(() => {
            target.textContent = "Copy";
        }, 1000);
    } catch (error) {
        console.log(error);
    }
}


Reliquary.MDCard = MDCard;
Reliquary.Image = ReliquaryImage;
Reliquary.Code = ReliquaryCode;
Reliquary.Gallery = ReliquaryGallery;
