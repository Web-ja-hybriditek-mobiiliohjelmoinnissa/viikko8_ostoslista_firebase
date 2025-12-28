import {
  firestore,
  SHOPPING,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  doc,
  deleteDoc,
  updateDoc,
} from "../firebase/Config";
import type { ShoppingItem } from "../types/ShoppingItem";

function shoppingCollection() {
  return collection(firestore, SHOPPING);
}

export function subscribeShoppingItems(
  onItems: (items: ShoppingItem[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const colRef = shoppingCollection();
  const q = query(colRef, orderBy("createdAt", "desc"));

  const unsubscribe = onSnapshot(
    q,
    (snap) => {
      const items: ShoppingItem[] = snap.docs.map((d) => {
        const data = d.data() as any;
        return {
          id: d.id,
          text: data.text ?? "",
          purchased: Boolean(data.purchased),
          createdAt: data.createdAt,
        };
      });
      onItems(items);
    },
    (err) => {
      if (onError) onError(err);
    }
  );

  return unsubscribe;
}

export async function addShoppingItem(text: string): Promise<void> {
  const value = text.trim();
  if (!value) return;

  await addDoc(shoppingCollection(), {
    text: value,
    purchased: false,
    createdAt: serverTimestamp(),
  });
}

export async function deleteShoppingItem(id: string): Promise<void> {
  await deleteDoc(doc(firestore, SHOPPING, id));
}

export async function togglePurchased(id: string, current: boolean): Promise<void> {
  await updateDoc(doc(firestore, SHOPPING, id), { purchased: !current });
}
