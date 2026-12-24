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
import clarice from "../assets/Clarice.jpg";
import archivedoor from "../assets/archive-door.jpg";
import armitageoak from "../assets/armitage-oak.jpg";
import clariceoak from "../assets/clarice-oak.jpg";
import doorprof from "../assets/door-prof.jpg";
import profprof from "../assets/prof-prof.jpg";
import profweaver from "../assets/prof-weaver.jpg";
import profyghul from "../assets/prof-yghul.jpg";
import professoralt from "../assets/professor-alt.jpg";
import spider from "../assets/spider.jpg";
import vaultdoor from "../assets/vault-door.jpg";
import yghuloak from "../assets/yghul-oak.jpg";
import yghulweaver from "../assets/yghul-weaver.jpg";
import VideoPlayer from "../components/VideoPlayer";
import codeEdit from "../assets/editor.gif"

export default function CosmicCode() {

    const imageGenRelic: relic = {
        codeTitle: 'Image Styles',
        codeBlock: codeBlocks.imageStyle,
        language: "TypeScript",
        gallery: [professoralt, clariceoak, yghuloak, armitageoak, archivedoor, doorprof, vaultdoor, profyghul, profprof, spider, profweaver, yghulweaver]
    }

    const team: relic = {
        carouselImages: [professor, clarice, horror]
    }

    const sharedContext: relic = {
        codeTitle: 'Shared Context',
        codeBlock: codeBlocks.conversation,
        language: "TypeScript",
    }

    const codeEditRelic: relic = {
        mainImage: codeEdit,
        codeBlock: codeBlocks.codeEditor,
        codeTitle: "Code Editor",
        language: "TSX"
    }

    return (
        <>
            <Hero title={cosmicContent.title} subtitle={cosmicContent.subtitle}/>
            <div className={styles.main}>
                <MainLayout>
                    <MDCard MDContent={cosmicContent.intro}/>
                    <Reliquary relic={team}>
                        <CarouselLayout>
                            <LeftCardLayout>
                                <Reliquary.Image index={0}/>
                                <Reliquary.MDCard MDContent={cosmicContent.librarian}/>
                            </LeftCardLayout>
                            <LeftCardLayout>
                                <Reliquary.Image index={1}/>
                                <Reliquary.MDCard MDContent={cosmicContent.artist}/>
                            </LeftCardLayout>
                            <LeftCardLayout>
                                <Reliquary.Image index={2}/>
                                <Reliquary.MDCard MDContent={cosmicContent.yghul}/>
                            </LeftCardLayout>
                        </CarouselLayout>
                    </Reliquary>

                    <Reliquary relic={{}}>
                        
                        <Reliquary.MDCard MDContent={cosmicContent.workspace}/>
                        
                        <VideoPlayer videoUrl="https://pub-b0bb8ac530f9439686987e66de902b26.r2.dev/Recording_12_22_2026_8_18_48_PM.mp4"/>
                    </Reliquary>

                    <Reliquary relic={sharedContext}>
                        <Reliquary.MDCard MDContent={cosmicContent.sharedContext}/>
                        <Reliquary.Code/>

                    </Reliquary>

                    <Reliquary relic={imageGenRelic}>
                        <LeftCardLayout>
                            <Reliquary.Image/>
                            <Reliquary.MDCard MDContent={cosmicContent.imageGen}/>
                        </LeftCardLayout>
                        <Reliquary.Code/>
                        <Reliquary.Gallery/>
                    </Reliquary>

                    <Reliquary relic={codeEditRelic}>
                        <LeftCardLayout>
                            <Reliquary.Image/>
                            <Reliquary.MDCard MDContent={cosmicContent.codeEditor}/>
                        </LeftCardLayout>
                        <Reliquary.Code/>
                    </Reliquary>
                
                </MainLayout>
            </div>
        </>
    )
}