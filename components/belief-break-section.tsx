"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function BeliefBreakSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 px-4 bg-secondary">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-card p-8 rounded-3xl shadow-sm"
          >
            <p className="text-lg text-muted-foreground mb-3">
              Beleza chama atenção.
            </p>
            <p className="text-2xl font-serif text-foreground">
              Posicionamento cria{" "}
              <span className="text-primary">respeito, interesse e valor</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card p-8 rounded-3xl shadow-sm"
          >
            <p className="text-lg text-muted-foreground mb-3">
              Confiança não nasce pronta.
            </p>
            <p className="text-2xl font-serif text-foreground">
              Ela é construída com{" "}
              <span className="text-primary">comportamento, postura e comunicação</span>.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
