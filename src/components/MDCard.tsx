import Markdown from "react-markdown";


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