"use client";

import { motion } from "framer-motion";
import { AmbientBackground } from "@/components/layout/ambient-background";
import { FloatingNav } from "@/components/layout/floating-nav";

import { DashboardSection } from "@/components/dashboard/dashboard-section";

import { SalesSection } from "@/components/sales/sales-section";
import { TransactionSummary } from "@/components/sales/transaction-summary";
import { MenuForm } from "@/components/sales/menu-form";
import { SalesHistorySection } from "@/components/sales/sales-history-section";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#0A0A0B] text-white">
      <AmbientBackground />

      <FloatingNav />

      {/* HERO SECTION */}
      <section className="relative flex min-h-screen items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
          }}
          className="relative z-10 text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
            NOT ANOTHER PHILOSOPHY PRESENTS
          </p>

          <h1 className="font-[family-name:var(--font-space-grotesk)] text-6xl font-bold tracking-tight md:text-8xl">
            NOT ANOTHER OS
          </h1>

          <div className="mt-10">
            <motion.button
              onClick={() => {
                document
                  .getElementById("dashboard")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
              whileHover={{
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 px-8 py-4 text-sm font-medium text-white backdrop-blur-xl transition"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-cyan-400/0 opacity-0 transition duration-500 group-hover:opacity-100" />

              <span className="relative z-10 tracking-wide">
                ENTER SYSTEM
              </span>
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* DASHBOARD */}
      <DashboardSection />

      {/* LIVE SALES */}
      <SalesSection />

      {/* TRANSACTION SUMMARY */}
      <TransactionSummary />

      {/* MENU MANAGEMENT */}
      <MenuForm />

      {/* REPORTS */}
      <SalesHistorySection />
    </main>
  );
}