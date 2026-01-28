"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Circle } from "lucide-react"

const painPoints = [
  "se sente insegura em ambientes sociais",
  "tem dificuldade de se impor",
  "sente que outras mulheres são mais valorizadas",
  "se esforça muito e recebe pouco"
]

export function IdentificationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 px-4 bg-card">
      <div className="max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-lg text-muted-foreground mb-8"
        >
          Se você:
        </motion.p>

        <div className="space-y-4 mb-12">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-4 p-4 bg-secondary/50 rounded-2xl"
            >
              <Circle className="w-3 h-3 text-primary fill-primary flex-shrink-0" />
              <span className="text-foreground">{point}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <p className="text-xl md:text-2xl font-serif text-foreground">
            O problema não é aparência.
          </p>
          <p className="text-2xl md:text-3xl font-serif text-primary mt-2">
            É posicionamento.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
