import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    question: "What is cold-pressed juice?",
    answer: "Cold-pressed juice is made using a hydraulic press that applies thousands of pounds of pressure to extract the maximum amount of liquid from fresh fruits and vegetables. No additional heat or oxygen is used in the process, meaning that no nutrients are lost in the heat of traditional pasteurization."
  },
  {
    question: "How long do your juices last?",
    answer: "Because our juices are 100% raw and unpasteurized, they have a shelf life of 3-5 days from the day they are pressed. We press daily and ship overnight to ensure you receive the freshest juice possible. Please keep them refrigerated at all times."
  },
  {
    question: "Do you use HPP (High Pressure Processing)?",
    answer: "No. We believe in true, raw juice. HPP is a method used to extend shelf life for weeks or months, but it alters the cellular structure of the juice and diminishes its nutritional value. We never use HPP."
  },
  {
    question: "Are your juices organic?",
    answer: "Yes! We use 100% USDA Certified Organic produce in all of our juices and wellness shots."
  },
  {
    question: "Can I drink juice while pregnant?",
    answer: "Our juices are raw and unpasteurized. While many pregnant women consume raw juice, we always recommend consulting with your healthcare provider before consuming unpasteurized products during pregnancy."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-background min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-12 text-center">Frequently Asked Questions</h1>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <button
                className="w-full px-6 py-6 flex justify-between items-center text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-lg">{faq.question}</span>
                {openIndex === index ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-muted-foreground" />}
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
