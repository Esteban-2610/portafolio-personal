import { useState, type ReactNode } from 'react';
import './Accordion.css';

export interface AccordionItem {
  id: string;
  question: string;
  answer: ReactNode;
}

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className={`accordion__item ${isOpen ? 'is-open' : ''}`}>
            <button
              className="accordion__trigger"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
            >
              <span>{item.question}</span>
              <span className="accordion__icon">{isOpen ? '−' : '+'}</span>
            </button>
            <div className="accordion__panel" style={{ maxHeight: isOpen ? '480px' : '0px' }}>
              <div className="accordion__content">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
