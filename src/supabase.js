import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
);

export function usePrices() {
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    supabase
      .from("items")
      .select("*")
      .then(({ data, error }) =>
        error ? setFailed(true) : setRows(new Map(data.map((r) => [r.id, r])))
      );
  }, []);

  return { rows, failed };
}

export function applyPrices(menu, rows, failed) {
  if (failed) return menu;

  return menu.map((item) => {
    const two = item.balady !== undefined;

    // لحد ما الأسعار تحمّل
    if (!rows) {
      return two ? { ...item, balady: "…", shamy: "…" } : { ...item, price: "…" };
    }

    const row = rows.get(item.id);
    if (!row) return item;

    return two
      ? { ...item, balady: row.price ?? "-", shamy: row.price2 ?? "-" }
      : { ...item, price: row.price ?? "-", description: row.note ?? item.description };
  });
}
