import MDCard from "../components/MDCard";
import MainLayout from "../layouts/MainLayout";
import { homePageContent } from "../content/home-page";
import Hero from "../components/Hero";
import styles from "./Page.module.css"

export default function Home() {


    return (
        <>
            <Hero title={homePageContent.title} subtitle={homePageContent.subtitle}/>
            <div className={styles.main}>
                <MainLayout>
                    <MDCard MDContent={homePageContent.intro}/>
                    <MDCard MDContent={homePageContent.portfolio}/>
                    <MDCard MDContent={homePageContent.skills}/>
                </MainLayout>
            </div>
        </>
    )
}