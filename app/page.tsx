"use client"

import { HeroSection } from "@/components/hero-section"
import { IdentificationSection } from "@/components/identification-section"
import { PainSection } from "@/components/pain-section"
import { BeliefBreakSection } from "@/components/belief-break-section"
import { MethodSection } from "@/components/method-section"
import { ContentSection } from "@/components/content-section"
import { AudienceSection } from "@/components/audience-section"
import { TransformationSection } from "@/components/transformation-section"
import { PriceSection } from "@/components/price-section"
import { GuaranteeSection } from "@/components/guarantee-section"
import { FinalCtaSection } from "@/components/final-cta-section"

export default function SalesPage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <IdentificationSection />
      <PainSection />
      <BeliefBreakSection />
      <MethodSection />
      <ContentSection />
      <AudienceSection />
      <TransformationSection />
      <PriceSection />
      <GuaranteeSection />
      <FinalCtaSection />
    </main>
  )
}
