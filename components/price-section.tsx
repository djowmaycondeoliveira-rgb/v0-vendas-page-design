"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Zap, Play, Clock } from "lucide-react"

export function PriceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 px-4 bg-background">
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-card p-8 md:p-12 rounded-3xl border-2 border-primary/20 shadow-xl text-center"
        >
          <p className="text-muted-foreground mb-2">Tudo isso por apenas</p>
          
          <div className="mb-8">
            <span className="text-5xl md:text-6xl font-serif text-foreground">
              R$ 147
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Zap className="w-4 h-4 text-primary" />
              <span>Acesso imediato</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Play className="w-4 h-4 text-primary" />
              <span>Conteúdo online</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span>Assista no seu ritmo</span>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full py-6 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Quero começar agora
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
