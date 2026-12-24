
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
//import { darcula } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { forge } from '../utils/forge-theme'

interface CodeProps {
    language: string;
    codeString: string;
}

export default function VillageCode({ language, codeString }: CodeProps) {
    return (
        <div>
            <SyntaxHighlighter language={language.toLowerCase()} style={forge} showLineNumbers={true} >
                {codeString}
            </SyntaxHighlighter>
        </div>
    )
}