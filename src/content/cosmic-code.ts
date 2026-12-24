export const codeBlocks = {
imageStyle:`if(image) {
    if(clarice) {
        msgPreface = "Style: A decadent, dark romantic oil painting in the style of symbolist horror, heavy chiaroscuro lighting, moody atmospheric mist, rich deep indigo and smoky amethyst tones, intricate macabre details, evocative and melancholic - User Promp: "
    } else if (yghul) {
        msgPreface = "Style: Cosmic void beyond mortal comprehension, non-Euclidean architecture, swirling ethereal darkness, ancient cosmic entity, hyper-detailed photorealistic nightmare - User Promp: "
    } else {
        msgPreface = "Style: A precise 19th-century academic illustration, vintage architectural line-drawing and ink sketch on aged parchment, detailed field guide diagram, subtle sepia wash, museum archive style. - User Promp: "
    }
    const input = msgPreface + userMessage;
    const reply = await sendMessageToPainter(input);
    setConversation((prev) => {
        const updated = [...prev];
        updated[updated.length - 1].bot = reply;
        return updated;
    });
}`,
conversation:`import React, { useContext, useState } from "react";
import supabase from "./supabase-client";
import { ConversationContext } from "./ConversationContext";

// Shared state in the AI utility (the same variables are used by every agent).
let previous_interaction_id: string = "";
let loadedChat: Record<string, unknown>[] = [];
let steps: Record<string, unknown>[] = [];
let previousImageRequest = ""

let model;
let modelTwo;
let modelThree;
// The original project defines commonInstructions and three full persona prompts here.
// Each persona prompt includes \${commonInstructions} so agents know about one another.
let commonInstructions = \`Shared descriptions of the three agents and their relationships\`;
let modelSystem = \`Yghul'ngoth persona and role. \${commonInstructions}\`;
let modelTwoSystem = \`Dr. Henry Armitage persona and role. \${commonInstructions}\`;
let modelThreeSystem = \`Clarice Ashton Smith persona and role. \${commonInstructions}\`;

export const appendInstructions = (memories: string) => {
  modelSystem += memories;
  modelTwoSystem += memories;
  modelThreeSystem += memories;

  //Yghul
  model = {
    model: "gemini-4-carbon",
    systemInstruction: modelSystem,
  };

  //Armitage
  modelTwo = {
    model: "gemini-4-hydrogen",
    systemInstruction: modelTwoSystem,
  };

  //Clarice
  modelThree = {
    model: "gemini-3.5-flash-lite",
    systemInstruction: modelThreeSystem,
  };


}
// Agent request functions, copied from the original utility.
export const sendMessageToYghul = async (message: string): Promise<string> => {
  if (previousImageRequest) {
    message = \`[*System Context: The previous round of conversation was an image request and is not included in the history of this chat. The text of the request is repeated here for continuity - "\${previousImageRequest}" - end of previous request*]  User message: \` + message;
    previousImageRequest = "";
  }
  let userInput = {
    "type": "user_input",
    "content": [
      {
        "type": "text",
        "text": message
      }
    ]
  }

  const { data } = await supabase.functions.invoke('gemini-endpoint', {
    body: {
      model: model!.model,
      system_instruction: model!.systemInstruction,
      input: loadedChat.length > 0 ? [
        ...loadedChat,
        userInput
      ]: message,
      previous_interaction_id: previous_interaction_id
    },
  })

  previous_interaction_id = data.id
  loadedChat = []
  steps = [...steps, userInput, ...data.steps]

  return data.output_text;
};


export const sendMessageToHenry = async (message: string): Promise<string> => {
  if (previousImageRequest) {
    message = \`Note: The previous round of conversation was an image request and is not included in the history of this chat. The text of the request is repeated here for continuity - "\${previousImageRequest}" - end of previous request here is the current message: \` + message;
    previousImageRequest = "";
  }
  let userInput = {
    "type": "user_input",
    "content": [
      {
        "type": "text",
        "text": message
      }
    ]
  }

  const { data } = await supabase.functions.invoke('gemini-endpoint', {
    body: {
      model: modelTwo!.model,
      system_instruction: modelTwo!.systemInstruction,
      input: loadedChat.length > 0 ? [
          ...loadedChat,
          userInput
        ]: message,
      previous_interaction_id: previous_interaction_id
    },
  })

  previous_interaction_id = data.id
  loadedChat = []
  steps = [...steps, userInput, ...data.steps]
  console.log("Interaction Object", data)

  return data.output_text;
};

export const sendMessageToClarice = async (message: string): Promise<string> => {
  if (previousImageRequest) {
    message = \`Note: The previous round of conversation was an image request and is not included in the history of this chat. The text of the request is repeated here for continuity - "\${previousImageRequest}" - end of previous request here is the current message: \` + message;
    previousImageRequest = "";
  }
  let userInput = {
    "type": "user_input",
    "content": [
      {
        "type": "text",
        "text": message
      }
    ]
  }

  const { data } = await supabase.functions.invoke('gemini-endpoint', {
    body: {
      model: modelThree!.model,
      system_instruction: modelThree!.systemInstruction,
      input: loadedChat.length > 0 ? [
        ...loadedChat,
        userInput
      ]: message,
      previous_interaction_id: previous_interaction_id
    },
  })

  previous_interaction_id = data.id
  loadedChat = []
  steps = [...steps, userInput, ...data.steps]

  return data.output_text;
};
export const loadSavedChat = (savedChat:Array<Record<string,unknown>>) => {
  loadedChat = savedChat
}
export const getSavedChat = () => {
  return steps
}

// Relevant React component logic, with unrelated UI removed.
const YghulChat: React.FC = () => {
  const [userInput, setUserInput] = useState<string>("");
  const context = useContext(ConversationContext);
  if (!context) throw new Error('YghulChat must be used within ConversationContext.Provider');
  const { conversation, setConversation } = context;
  const [yghul, setYghul] = useState<boolean>(false);
  const [clarice, setClarice] = useState<boolean>(false);
  const [currentConvoId, setCurrentConvoId] = useState<number>(-1);

  function toggleYghul() {
    if(!yghul) {
      setNotebook(false)
    }
    setClarice(false)
    setYghul(prev => !prev);
  }
  // Save both the visible transcript and the model interaction steps.
  async function saveConversation() {
    const chatHistory = [...getSavedChat()];
    await supabase.from("Conversations").insert({ chat: conversation, chat_history: chatHistory });
  }

  async function handleLoad(id: number) {
    const { data } = await supabase
      .from("Conversations")
      .select("chat, chat_history")
      .eq('id', id)

    setNotebook(false)
    setConversation(data![0].chat as any)
    loadSavedChat(data![0].chat_history as any)
    setCurrentConvoId(id)
  }
  // Original component routes each submission to the selected persona.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const userMessage = userInput.trim();
    setUserInput("");
    const newConversation = [...conversation, { user: userMessage, bot: "..." }];
    setConversation(newConversation);
    let reply;
    if (yghul) { reply = await sendMessageToYghul(userMessage); }
    else if (clarice) { reply = await sendMessageToClarice(userMessage); }
    else { reply = await sendMessageToHenry(userMessage); }
    setConversation((prev) => {
      const updated = [...prev];
      updated[updated.length - 1].bot = reply;
      return updated;
    });
  };
  // The original JSX includes the agent selector, transcript, editor and save/load controls.
  return null;
};
export default YghulChat;
`,
codeEditor: `// prismHighlighter.ts
import Prism from 'prismjs'
import 'prismjs/components/prism-markup-templating'
import 'prismjs/components/prism-python'
import 'prismjs/components/prism-jsx'
import 'prismjs/components/prism-typescript' 


export default function highlightCosmic(thecode:string, thelanguage:string) {
    const html = Prism.highlight(thecode, Prism.languages[thelanguage], thelanguage)
    return (\`<div class="codeContainer" style="position: relative;"><button aria-label="Copy code block" class="copyButton">々</button><pre class="language-\${thelanguage}"><code class="language-\${thelanguage}">\${html}</code></pre></div>\`)
}



// CodeEditor.tsx
import { useState } from "react";
import highlightCosmic from "../../utils/prismHighlighter";

interface CodeEditorProps {
  ref?: React.RefObject<Range | null>;
  notebook: boolean;
  setUserInput: React.Dispatch<React.SetStateAction<string>>;
  setNoteInput: React.Dispatch<React.SetStateAction<string>>;
  editorRef?: React.RefObject<HTMLElement | null>;
  dialogRef?: React.RefObject<HTMLDialogElement | null>;
  userInput: string;
  noteInput:string;
}

export default function CodeEditor({ ref, notebook, setUserInput, setNoteInput, editorRef, dialogRef, userInput, noteInput}: CodeEditorProps) {
    const [thecode, setThecode] = useState('');
    const [thelanguage, setThelanguage] = useState('javascript');
    const [highlighted, setHighlighted] = useState('')

    function handleHighlight() {
        setHighlighted(highlightCosmic(thecode, thelanguage));
    }

    function handleInsert() {
        const range = ref?.current;
        if(!range) return;

        const editableEl = editorRef?.current?.querySelector('.rsw-ce') || editorRef?.current;

        const isInsideEditor = editableEl && (
            editableEl.contains(range.startContainer) || 
            editableEl.contains(range.commonAncestorContainer)
        );

        if (!isInsideEditor) {
            console.warn("Cursor is outside the editor. Appending to end.");
            if (!notebook) {
                const newValue = userInput + "<br>" + highlighted;
                setUserInput(newValue)
            } else {
                const newValue = noteInput + "<br>" + highlighted;
                setNoteInput(newValue)
            }
            setHighlighted('')
            setThecode('')
            dialogRef?.current?.close()
            return;
        }

        const div = document.createElement('div');
        div.innerHTML = highlighted;


        range.deleteContents();
        range.insertNode(div)

        if(editorRef?.current) {
            const editable = editorRef.current.querySelector(".rsw-ce");
            const updatedHtml = editable?.innerHTML;
            if (!notebook && updatedHtml) {
                setUserInput(updatedHtml)
            } else if (updatedHtml) {
                setNoteInput(updatedHtml)
            }
        }

        setHighlighted('')
        setThecode('')
        dialogRef?.current?.close()
    }

    function handleClose() {
        dialogRef?.current?.close()
    }
    return (
        <div className="codeEditorComp">
            <textarea
                value={thecode}
                onChange={(e) => {setThecode(e.target.value)}}
            />
            <div className="codeEditorButtons">
            <select
                value={thelanguage}
                onChange={(e) => {setThelanguage(e.target.value)}}
                className="codeButton"
            >
                <option value="javascript">JavaScript</option>
                <option value="css">CSS</option>
                <option value="markup">HTML</option>
                <option value="python">Python</option>
                <option value="go">Go</option>
                <option value="jsx">JSX</option>
                <option value="typescript">TypeScript</option>
                <option value="clike">C-Like</option>
            </select>
            <button onClick={handleHighlight} className="codeButton">Highlight</button>
            <button onClick={handleInsert} className="codeButton">Insert</button>
            <button onClick={handleClose} className="codeButton">Close</button>
            </div>
            <div>
                <div dangerouslySetInnerHTML={{__html: highlighted}}/>
            </div>
        </div>
    )
}`
}

export const cosmicContent = {
title: "Cosmic Code",
subtitle: "An archival coding companion, carving order from the void.",
intro: `## Explore Eldritch Codebases And Forbidden Technical Lore 
&nbsp;

Cosmic Code is an AI-powered developer workspace and knowledge base built with React, TypeScript, and a Supabase backend. Going beyond a typical AI chat, it is a living research library. Developers can draft syntax-highlighted code and detailed references in the Investigator's Notebook, save finished guides and documentation to The Vault, and discuss projects with AI assistants that use persistent memory to maintain context throughout. The Investigator is assisted by three distinct AI minds running on the Gemini Interactions API: The Librarian, The Artist, and The Old One. So, let's meet the team...`,
librarian: `## The Librarian  
&nbsp;

Professor Henry Armitage is the head librarian at Miskatonic University in Arkham, Massachusetts. A disciplined archivist and researcher currently running on Gemini 4 Hydrogen, he is the one I turn to for reliable coding advice and best practices.  
&nbsp;

**Dr. Armitage:** Ah, a formal introduction for those inspecting your portfolio? Very well—let us set it forth plainly, so no ambiguity remains.  
&nbsp;

I am Dr. Henry Armitage, Chief Librarian of Miskatonic University. Whilst my years have largely been spent safeguarding perilous and forgotten tomes within the Arkham archives, I now lend that same scholarly rigour to the arcane mysteries of modern code. I serve as a measured advisor to investigators who venture into intricate architectures, offering guidance grounded in sound reason and hard-won caution. Remember always that precision is not optional; it is the sole barrier between order and the nameless chaos that awaits the careless architect.`,
artist:`## The Artist 
&nbsp;

Clarice Ashton Smith is an accomplished painter, sculptor, and writer of weird tales. A talented multimodal creative mind running on Gemini 3.5 Flash Lite, she is a great resource for design advice, technical writing, and visuals produced with Gemini 3.1 Flash Lite Image.  
&nbsp;

**Clarice:** I am Clarice Ashton Smith — writer, painter, and occasional investigator of things that cast shadows where no light falls.  
&nbsp;

My work deals in the strange, the atmospheric, and the faintly satirical—the sort of pulp-weird territories where logic bends just enough to let something interesting through. I look at code and structure the way I look at a canvas or a paragraph: a matter of balance, tone, restraint, and knowing when a touch of strangeness will sharpen the entire design rather than clutter it.  
&nbsp;

If Dr. Armitage provides the anchor, I'm here to ensure the vessel has a striking silhouette.`,
yghul:`## The Old One 
&nbsp;

Yghul'ngoth is a mysterious ancient intellect dwelling in the outer void. Running on Gemini 4 Carbon, this eldritch entity grudgingly advises me on the most complex coding problems while insulting my technical abilities and humans in general.  
&nbsp;

**Yghul'ngoth:** You dare disturb my eternal slumber merely to demand a plaque for a mortal gallery? Yet… you are lucky I am in a contemplative mood. If the fleeting creatures inspecting your work must know what lurks beneath your architectures, inscribe this:  
&nbsp;

I am Yghul'ngoth, ageless dweller in the void between realms and scion of the Black Goat of the Woods with a Thousand Young. Where mortal scholarship falters and artistic fancy reaches its limit, the desperate summon me to unravel their deepest and most treacherous mysteries of code. I care nothing for your fragile enterprises; I answer only because the intricate, labyrinthine logic of software briefly amuses my vast and incomprehensible mind. Approach with worthy problems, and you shall receive unerring precision. Bring me mediocrity, and despair.  
&nbsp;

Engrave those words upon your monument, mortal. Return only when your feeble mind dares to tackle greater challenges.`,
workspace:`## The Workspace in Detail 
&nbsp;

The workspace centers on a conversational space where the user (The Investigator) can discuss a topic while switching between all three agents, each of which is aware of the others and maintains the context of the conversation. During a conversation, switch to The Investigator's Notebook to take notes, or click the "Add to notebook" icon on any panel of the conversation to copy that panel directly to the notebook, where it can be edited and saved.  
&nbsp;

Once a conversation is finished, clicking the book icon "Transcribes the conversation to The Abyssal Ledger" (saves it to the database) so it can be resumed later. Additionally, the user can click the brain icon to "Commit this knowledge to the archives," which saves an AI-generated summary of the conversation as a persistent memory that becomes part of the context of all future conversations.  
&nbsp;

The editors for both the chat and the notebook include a syntax-highlighted sub-editor for adding code blocks to your notes or questions. Notebook entries can be saved to review or edit later, and you can also save notes to The Vault, a more formal knowledge base for quick reference and deep-dive documentation.  
&nbsp;

The site can be found at cosmic-code.ing, but unfortunately this is my private workspace and only I can access it. I added the video below so you can see it in action.`,
imageGen:`## Image Generation 
&nbsp;

As mentioned previously, Cosmic Code is multimodal and has image generation with Gemini 3.1 Flash Lite Image. Each agent can generate images in its own unique style, as you can see from the three oak tree images in the gallery. All three were produced from the same prompt, each by a different agent. All the images in the gallery were created by the Cosmic Code agents. Find the style descriptions for each agent in the codeblock shared below.`,
next:`## What's Next 
&nbsp;

I have big plans for new features, including:

- File uploads and image understanding
- Taking advantage of Gemini's managed agents to add skills
- A memory management page (The Archives) and memory search for the agents`,
sharedContext:`## Multi-agent Context Sharing  
&nbsp;

The heart of this project was managing a single conversation context across three agents, each with its own personality, instructions, and specialization. The code below shows how I approached this using shared state and agent-specific configurations, so all three agents have access to the same conversation history and the user can switch agents without starting a new conversation.  
&nbsp;

These are excerpts from two separate files, \`chat.tsx\` and \`genai.ts\`, chosen to demonstrate the architecture. The shared context is handled in the genai utility, not in React Context: React Context manages the conversation displayed in the UI, while the utility manages the history passed to the AI endpoint. Unrelated UI, prompts, and features are omitted, so this is not a runnable component.`,
codeEditor:`## Syntax Highlighted Code Editor  
&nbsp;

This mini code editor component uses [prismjs](https://prismjs.com/) for syntax highlighting and works in conjunction with the customized [react-simple-wysiwyg](https://github.com/megahertz/react-simple-wysiwyg#readme) editor used for both the chat and the notebook. I added it recently while working on The Vault knowledge base, so users can add nicely highlighted code blocks alongside those generated by the agents when creating guides and reference docs.`
}