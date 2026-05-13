"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { useSalesHistoryStore } from "@/store/sales-history-store";

export function DashboardSection() {
  const transactions = useSalesHistoryStore(
    (state) => state.transactions
  );

  const todayTransactions = useMemo(() => {
    const today = new Date();

    return transactions.filter((transaction) => {
      const transactionDate = new Date(
        transaction.createdAt
      );

      return (
        transactionDate.toDateString() ===
        today.toDateString()
      );
    });
  }, [transactions]);

  const totalRevenue = useMemo(() => {
    return todayTransactions.reduce(
      (sum, transaction) =>
        sum + transaction.totalAmount,
      0
    );
  }, [todayTransactions]);

  const totalCash = useMemo(() => {
    return todayTransactions
      .filter(
        (transaction) =>
          transaction.paymentType === "Cash"
      )
      .reduce(
        (sum, transaction) =>
          sum + transaction.totalAmount,
        0
      );
  }, [todayTransactions]);

  const totalUPI = useMemo(() => {
    return todayTransactions
      .filter(
        (transaction) =>
          transaction.paymentType === "UPI"
      )
      .reduce(
        (sum, transaction) =>
          sum + transaction.totalAmount,
        0
      );
  }, [todayTransactions]);

  return (
    <motion.section
      id="dashboard"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1,
        ease: "easeOut",
      }}
      viewport={{ once: true }}
      className="px-6 pb-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            System Overview
          </p>

          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-white md:text-5xl">
            Dashboard
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-sm text-zinc-500">
              Today's Revenue
            </p>

            <h3 className="mt-4 text-3xl font-bold text-white">
              ₹{totalRevenue}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-sm text-zinc-500">
              Cash Payments
            </p>

            <h3 className="mt-4 text-3xl font-bold text-white">
              ₹{totalCash}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-sm text-zinc-500">
              UPI Payments
            </p>

            <h3 className="mt-4 text-3xl font-bold text-white">
              ₹{totalUPI}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-sm text-zinc-500">
              Transactions
            </p>

            <h3 className="mt-4 text-3xl font-bold text-white">
              {todayTransactions.length}
            </h3>
          </div>
        </div>
      </div>
    </motion.section>
  );
}