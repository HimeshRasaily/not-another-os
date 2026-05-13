"use client";

import { motion } from "framer-motion";
import { useMenuStore } from "@/store/menu-store";
import { useTransactionStore } from "@/store/transaction-store";

export function SalesSection() {
  const menuItems = useMenuStore((state) => state.menuItems);

  const removeMenuItem = useMenuStore(
    (state) => state.removeMenuItem
  );

  const items = useTransactionStore(
    (state) => state.items
  );

  const increaseQuantity = useTransactionStore(
    (state) => state.increaseQuantity
  );

  const decreaseQuantity = useTransactionStore(
    (state) => state.decreaseQuantity
  );

  return (
    <motion.section
      id="sales"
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
          <p className="text-xs uppercase tracking-[0.5em] text-zinc-600">
            LIVE SYSTEM
          </p>

          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-white md:text-5xl">
            Now Serving
          </h2>
        </div>

        {menuItems.length === 0 ? (
          <div className="relative overflow-hidden rounded-[2rem] border border-white/5 bg-white/[0.02] px-10 py-20 text-center">
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="relative z-10">
              <p className="text-sm uppercase tracking-[0.4em] text-zinc-600">
                System Idle
              </p>

              <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-white">
                Waiting for menu input
              </h3>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {menuItems.map((item) => {
              const transactionItem = items.find(
                (i) => i.id === item.id
              );

              const quantity =
                transactionItem?.quantity || 0;

              return (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-600">
                      {item.category}
                    </p>

                    <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-white">
                      {item.name}
                    </h3>
                  </div>

                  <div className="mt-10 flex items-center justify-between">
                    <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                      ₹{item.price}
                    </p>

                    <button
                      onClick={() =>
                        removeMenuItem(item.id)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-sm text-zinc-500 transition hover:border-red-400/30 hover:text-red-400"
                    >
                      ×
                    </button>
                  </div>

                  <div className="mt-8 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition hover:bg-white/10"
                    >
                      −
                    </button>

                    <div className="text-center">
                      <p className="text-xs uppercase tracking-[0.3em] text-zinc-600">
                        Quantity
                      </p>

                      <h3 className="mt-1 text-2xl font-bold text-white">
                        {quantity}
                      </h3>
                    </div>

                    <button
                      onClick={() =>
                        increaseQuantity({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                        })
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition hover:bg-white/10"
                    >
                      +
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.section>
  );
}