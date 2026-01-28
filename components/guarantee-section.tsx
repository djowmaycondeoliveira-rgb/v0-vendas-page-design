"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Shield } from "lucide-react"

export function GuaranteeSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-16 px-4 bg-card">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center gap-6 p-8 bg-secondary/50 rounded-3xl"
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl text-foreground mb-2">
              Garantia de 7 dias
            </h3>
            <p className="text-muted-foreground">
              Se não fizer sentido pra você, é só pedir reembolso.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
