"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useTransactionStore } from "@/store/transaction-store";
import { useSalesHistoryStore } from "@/store/sales-history-store";
export function TransactionSummary() {
  const items = useTransactionStore(
    (state) => state.items
  );
  const clearTransaction = useTransactionStore(
  (state) => state.clearTransaction
);

const addTransaction = useSalesHistoryStore(
  (state) => state.addTransaction
);

  const [paymentType, setPaymentType] =
    useState("Cash");
    const [saved, setSaved] = useState(false);

  const totalItems = useMemo(() => {
    return items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
  }, [items]);

  const totalAmount = useMemo(() => {
    return items.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );
  }, [items]);
const handleCompleteTransaction = () => {
  if (items.length === 0) return;

  addTransaction({
    id: crypto.randomUUID(),
    items,
    totalAmount,
    paymentType,
    createdAt: new Date().toISOString(),
  });

  clearTransaction();

  setSaved(true);

  setTimeout(() => {
    setSaved(false);
  }, 2000);
};
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      viewport={{ once: true }}
      className="px-6 pb-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-zinc-600">
                ACTIVE TRANSACTION
              </p>

              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-white">
                ₹{totalAmount}
              </h2>

              <p className="mt-2 text-zinc-500">
                {totalItems} items selected
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {["Cash", "UPI", "Split"].map(
                (type) => (
                  <button
                    key={type}
                    onClick={() =>
                      setPaymentType(type)
                    }
                    className={`rounded-2xl px-5 py-3 text-sm font-medium transition ${
                      paymentType === type
                        ? "bg-white text-black"
                        : "border border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    {type}
                  </button>
                )
              )}

              <button
  onClick={handleCompleteTransaction}
  className="rounded-2xl bg-purple-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-purple-400"
>
  {saved ? "Transaction Saved" : "Complete"}
</button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}