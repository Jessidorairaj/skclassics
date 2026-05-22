import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { question: 'What makes this platform modern?', answer: 'We deliver responsive interactions, glassmorphism visuals, and motion-rich UI designed for scalable digital solutions.' },
  { question: 'Can I book a tutor session instantly?', answer: 'Yes, every tutor card includes live availability and a one-click booking CTA to start your session quickly.' },
  { question: 'Do workshops include certificates?', answer: 'All live workshops include completion certificates and professional takeaways for every attendee.' },
  { question: 'Is the LMS dashboard fully responsive?', answer: 'Absolutely — all dashboard views are optimized for desktop and mobile with polished responsive transitions.' },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="grid gap-4">
      {faqs.map((faq, index) => {
        const isOpen = index === openIndex;
        return (
          <button
            key={faq.question}
            type="button"
            onClick={() => setOpenIndex(isOpen ? null : index)}
            className="group w-full rounded-[2rem] border border-cardBorder bg-card/95 p-6 text-left transition-all duration-300 hover:border-primary/50"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-lg font-semibold text-white">{faq.question}</span>
              <ChevronDown className={`w-5 h-5 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </div>
            <p className={`mt-4 text-textMuted transition-[max-height] duration-300 ${isOpen ? 'max-h-96' : 'max-h-0 overflow-hidden'}`}>
              {faq.answer}
            </p>
          </button>
        );
      })}
    </div>
  );
}
