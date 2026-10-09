"use client";

import { motion } from "framer-motion";

interface KineticTitleProps {
  /** Lines separated by "\n"; wrap words in *asterisks* for the serif accent. */
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  play?: boolean;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export default function KineticTitle({ text, as = "h2", className, delay = 0, play }: KineticTitleProps) {
  const Tag = as;
  const plain = text.replace(/\*/g, "").replace(/\n/g, " ");
  let wordIndex = 0;

  const trigger =
    play === undefined
      ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } }
      : { animate: play ? "show" : "hidden" };

  return (
    <Tag className={className} aria-label={plain}>
      <motion.span aria-hidden initial="hidden" {...trigger} className="kt-inner">
        {text.split("\n").map((line, li) => (
          <span key={li} className="kt-line">
            {line.split(/(\*[^*]+\*)/).filter(Boolean).map((chunk, ci) => {
              const accent = chunk.startsWith("*");
              const words = chunk.replace(/\*/g, "").split(" ").filter(Boolean);
              return words.map((word, wi) => {
                const i = wordIndex++;
                return (
                  <span key={`${ci}-${wi}`} className="kt-mask">
                    <motion.span
                      className={accent ? "kt-word accent" : "kt-word"}
                      variants={{
                        hidden: { y: "110%", rotate: 4 },
                        show: { y: "0%", rotate: 0 },
                      }}
                      transition={{ duration: 1, delay: delay + i * 0.06, ease: EASE }}
                    >
                      {word}
                    </motion.span>
                  </span>
                );
              });
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
