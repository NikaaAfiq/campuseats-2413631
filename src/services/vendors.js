import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  getDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase.js";

// Every subscribe function returns an unsubscribe function for useEffect cleanup.

export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, "vendors"),
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  );
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, "vendors", vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  );
}

export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("status", "==", "pending"));
  return onSnapshot(
    q,
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  );
}

export function subscribeToOwnerVendor(ownerUid, onData, onError) {
  const q = query(collection(db, "vendors"), where("ownerUid", "==", ownerUid));
  return onSnapshot(
    q,
    (snap) =>
      onData(
        snap.docs.length
          ? { id: snap.docs[0].id, ...snap.docs[0].data() }
          : null,
      ),
    onError,
  );
}

export async function approveVendor(vendorId) {
  const vendorRef = doc(db, "vendors", vendorId);
  const snap = await getDoc(vendorRef);
  const batch = writeBatch(db);
  batch.update(vendorRef, { status: "approved" });
  batch.update(doc(db, "users", snap.data().ownerUid), { role: "vendor" });
  await batch.commit();
}

// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, category, onData, onError) {
  const menuRef = collection(db, "vendors", vendorId, "menu");
  const q =
    category && category !== "All"
      ? query(menuRef, where("category", "==", category))
      : menuRef;

  return onSnapshot(
    q,
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  );
}

export async function addMenuItem(vendorId, item) {
  const ref = await addDoc(collection(db, "vendors", vendorId, "menu"), item);
  return ref.id;
}

export async function setItemAvailable(vendorId, itemId, available) {
  await updateDoc(doc(db, "vendors", vendorId, "menu", itemId), { available });
}

export async function deleteMenuItem(vendorId, itemId) {
  await deleteDoc(doc(db, "vendors", vendorId, "menu", itemId));
}

export async function setVendorOpen(vendorId, isOpen) {
  await updateDoc(doc(db, "vendors", vendorId), { isOpen });
}

export function subscribeToMyVendor(ownerUid, onData, onError) {
  if (!ownerUid) {
    onData(null);
    return () => {};
  }
  const q = query(collection(db, "vendors"), where("ownerUid", "==", ownerUid));
  return onSnapshot(
    q,
    (snap) =>
      onData(
        snap.docs.length
          ? { id: snap.docs[0].id, ...snap.docs[0].data() }
          : null,
      ),
    onError,
  );
}

export async function applyAsVendor(user, { name, location, openHours }) {
  await addDoc(collection(db, "vendors"), {
    name: name.trim(),
    location: location.trim(),
    openHours: openHours.trim(),
    ownerUid: user.uid,
    isOpen: false,
    status: "pending",
  });
}

// one-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db);
  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, "vendors", id), vendor);
    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, "vendors", id, "menu", itemId), item);
    }
  }
  await batch.commit();
}
