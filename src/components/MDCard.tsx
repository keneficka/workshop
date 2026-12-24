import Markdown from "react-markdown";
import styles from "./MDCard.module.css"

interface TextProps {
    MDContent: string;
}

export default function MDCard({ MDContent }: TextProps) {
    return (
        <div className={`${styles.mdcard} mdcard`}>
            <Markdown>{MDContent}</Markdown>
        </div>
    )
}