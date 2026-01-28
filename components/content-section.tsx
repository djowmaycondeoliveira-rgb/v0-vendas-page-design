"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const days = [
  { day: 1, title: "O erro que te faz se sentir invisível" },
  { day: 2, title: "Presença feminina na prática" },
  { day: 3, title: "Comunicação que cria valor" },
  { day: 4, title: "Autossabotagem feminina" },
  { day: 5, title: "Feminilidade como comportamento" },
  { day: 6, title: "Posicionamento nos relacionamentos" },
  { day: 7, title: "Nova identidade e manutenção da confiança" }
]

export function ContentSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 px-4 bg-card">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-serif text-3xl md:text-4xl text-foreground text-center mb-16"
        >
          7 dias de transformação
        </motion.h2>

        <div className="space-y-4">
          {days.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-6 p-5 bg-background rounded-2xl border border-border hover:border-primary/30 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground font-semibold">{item.day}</span>
              </div>
              <p className="text-foreground font-medium">{item.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
