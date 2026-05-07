"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation";

export default function HeroSection() {
    const navigate = useRouter();
  return (
    <>
    <div className="min-h-screen w-full relative flex items-center justify-center">
  {/* Radial Gradient Background from Top */}
  <div
    className="absolute inset-0 z-0"
    style={{
      background: "radial-gradient(125% 125% at 50% 10%, #fff 40%, #1e9df1 100%)",
    }}
  />
  {/* Your Content/Components */}



   {/* 💎 Center Content */}
   <div className="relative z-20 flex items-center justify-center h-full px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-center space-y-6"
        >

          {/* 🏷 Badge */}
          <Badge className="px-4 py-1 text-sm bg-primary/10 text-primary border border-primary/20 rounded-full">
            🇮🇳 India Pincode Finder
          </Badge>

          {/* 🏆 Title */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Find Any Indian Address
            <span className="block text-primary">
              Instantly by Pincode
            </span>
          </h1>

          {/* 📝 Description */}
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
            Get accurate district, taluka, and state details from any
            6-digit Indian PIN code. Perfect for logistics, fintech KYC,
            e-commerce validation, and mapping systems.
          </p>

          {/* 🚀 Button */}
          <div>
            <Button
              size="lg"
              className="rounded-2xl px-8 py-6 text-lg shadow-lg hover:scale-105 transition-transform cursor-pointer"
              onClick={()=>(navigate.push('/india-pincode-finder'))}
            >
              Get Started
            </Button>
          </div>

        </motion.div>
      </div>
</div>
    </>
  )
}