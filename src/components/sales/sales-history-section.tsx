"use client";

import { motion } from "framer-motion";
import { useSalesHistoryStore } from "@/store/sales-history-store";

export function SalesHistorySection() {
  const transactions = useSalesHistoryStore(
    (state) => state.transactions
  );

  return (
    <motion.section
    id="reports"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      viewport={{ once: true }}
      className="px-6 pb-32 pt-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.5em] text-zinc-600">
            SALES HISTORY
          </p>

          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-white md:text-5xl">
            Transaction Ledger
          </h2>
        </div>

        {transactions.length === 0 ? (
          <div className="rounded-[2rem] border border-white/5 bg-white/[0.03] px-10 py-20 text-center">
            <p className="text-zinc-500">
              No completed transactions yet.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl">
            <div className="grid grid-cols-4 border-b border-white/10 px-6 py-5 text-xs uppercase tracking-[0.3em] text-zinc-600">
              <p>Date</p>
              <p>Items</p>
              <p>Payment</p>
              <p className="text-right">Total</p>
            </div>

            <div>
              {transactions.map((transaction) => {
                const formattedDate =
                  new Date(
                    transaction.createdAt
                  ).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  });

                const itemSummary =
                  transaction.items
                    .map(
                      (item) =>
                        `${item.name} ×${item.quantity}`
                    )
                    .join(", ");

                return (
                  <div
                    key={transaction.id}
                    className="grid grid-cols-4 border-b border-white/5 px-6 py-6 text-sm text-zinc-300 last:border-none"
                  >
                    <p className="text-zinc-500">
                      {formattedDate}
                    </p>

                    <p className="max-w-xs">
                      {itemSummary}
                    </p>

                    <p>
                      {transaction.paymentType}
                    </p>

                    <p className="text-right font-semibold text-white">
                      ₹{transaction.totalAmount}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}