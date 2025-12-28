import { useEffect, useState } from "react";
import type { ShoppingItem } from "../types/ShoppingItem";
import {
  subscribeShoppingItems,
  addShoppingItem,
  deleteShoppingItem,
  togglePurchased,
} from "../services/shoppingService";

export default function useShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);

    const unsubscribe = subscribeShoppingItems(
      (rows) => {
        setItems(rows);
        setLoading(false);
      },
      () => setLoading(false)
    );

    return () => unsubscribe();
  }, []);

  async function add(text: string): Promise<void> {
    await addShoppingItem(text);
  }

  async function remove(id: string): Promise<void> {
    await deleteShoppingItem(id);
  }

  async function toggle(id: string, current: boolean): Promise<void> {
    await togglePurchased(id, current);
  }

  return { items, loading, add, remove, toggle };
}
