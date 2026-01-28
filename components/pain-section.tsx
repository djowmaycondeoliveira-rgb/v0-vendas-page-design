"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const thoughts = [
  "Por que eu nunca sou escolhida?",
  "Por que parece tão fácil para as outras?",
  "Por que não me levam a sério?",
  "O que há de errado comigo?"
]

export function PainSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 px-4 bg-background">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-serif text-3xl md:text-4xl text-foreground mb-12"
        >
          Talvez você já tenha pensado:
        </motion.h2>

        <div className="space-y-6 mb-12">
          {thoughts.map((thought, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="text-xl md:text-2xl text-muted-foreground italic"
            >
              &ldquo;{thought}&rdquo;
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="pt-8 border-t border-border"
        >
          <p className="text-lg text-muted-foreground mb-4">
            A verdade é simples e libertadora:
          </p>
          <p className="text-xl md:text-2xl font-serif text-foreground">
            ninguém te ensinou a construir{" "}
            <span className="text-primary">presença, valor e confiança</span>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
