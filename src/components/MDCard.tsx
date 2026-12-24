import Markdown from "react-markdown";
import _styles from "./MDCard.module.css"

interface TextProps {
    MDContent: string;
}

export default function MDCard({ MDContent }: TextProps) {
    return (
        <div className="mdcard">
            <Markdown>{MDContent}</Markdown>
        </div>
    )
}