import type { JSX } from "react";

import '../styles/Accordion.css'

interface AccordionProps{
    title: string;
    body: JSX.Element[];
}
function Accordion({title, body}: AccordionProps) {
  return (
    <details name={title.replaceAll(' ', '_')}>
        <summary>
            <h3>
                {title}
            </h3>
            <span> ({body.length})</span>
        </summary>
        <div className="content">
            {body}
        </div>
    </details>
  )
}

export default Accordion