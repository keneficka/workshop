import MDCard from "../components/MDCard";
import MainLayout from "../layouts/MainLayout";
import CarouselLayout from "../layouts/CarouselLayout"
import { cosmicContent } from "../content/cosmic-code"
import Hero from "../components/Hero";
import styles from "./Page.module.css"
import { Reliquary } from "../components/Reliquary";
import type { relic } from "../utils/interfaces";
import  professor from '../assets/professor.jpg'
import LeftCardLayout from "../layouts/LeftCardLayout";
import { codeBlocks } from "../content/cosmic-code";
import horror from "../assets/horror.jpg";
import painting from "../assets/painting.jpg";
import CosmicDemo from "../videos/CosmicDemo"

export default function CosmicCodeSample() {

    const testRelic: relic = {
        mainImage: professor,
        codeTitle: 'Small World',
        codeBlock: codeBlocks.testSample,
        language: "python",
        gallery: [professor, horror, painting]
    }

    const testRelic2: relic = {
        carouselImages: [professor, horror, painting]
    }

    return (
        <>
            <Hero title={cosmicContent.title} subtitle={cosmicContent.subtitle}/>
            <div className={styles.main}>
                <MainLayout>
                    <CosmicDemo/>
                    <MDCard MDContent={cosmicContent.intro}/>
                    <Reliquary relic={testRelic}>
                        <LeftCardLayout>
                            <Reliquary.Image/>
                            <Reliquary.MDCard MDContent={cosmicContent.intro}/>
                        </LeftCardLayout>
                        <Reliquary.Code/>
                        <Reliquary.Gallery/>
                    </Reliquary>

                    <Reliquary relic={testRelic2}>
                        <CarouselLayout>
                            <LeftCardLayout>
                                <Reliquary.Image index={0}/>
                                <Reliquary.MDCard MDContent={cosmicContent.intro}/>
                            </LeftCardLayout>
                            <LeftCardLayout>
                                <Reliquary.Image index={1}/>
                                <Reliquary.MDCard MDContent={cosmicContent.intro}/>
                            </LeftCardLayout>
                            <LeftCardLayout>
                                <Reliquary.Image index={2}/>
                                <Reliquary.MDCard MDContent={cosmicContent.intro}/>
                            </LeftCardLayout>
                        </CarouselLayout>
                    </Reliquary>
                </MainLayout>
            </div>
        </>
    )
}