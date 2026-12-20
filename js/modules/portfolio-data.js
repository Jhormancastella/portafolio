import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { db } from "./firebase-client.js";

const editableCollections = new Set([
  "hero_images",
  "skills",
  "projects",
  "about_texts"
]);

function assertEditableCollection(collectionName) {
  if (!editableCollections.has(collectionName)) {
    throw new Error(`Colección no permitida: ${collectionName}`);
  }
}

export async function getProfile() {
  const snapshot = await getDoc(doc(db, "profile", "main"));
  return snapshot.exists()
    ? { ...snapshot.data(), id: snapshot.id }
    : null;
}

export async function saveProfile(data) {
  await setDoc(doc(db, "profile", "main"), data, { merge: true });
}

export async function listRecords(collectionName, { activeOnly = false } = {}) {
  assertEditableCollection(collectionName);

  const snapshot = await getDocs(
    query(collection(db, collectionName), orderBy("sort_order"))
  );
  const records = snapshot.docs.map(item => ({ ...item.data(), id: item.id }));
  return activeOnly ? records.filter(item => item.active === true) : records;
}

export async function createRecord(collectionName, data) {
  assertEditableCollection(collectionName);
  return addDoc(collection(db, collectionName), data);
}

export async function updateRecord(collectionName, id, data) {
  assertEditableCollection(collectionName);
  await updateDoc(doc(db, collectionName, id), data);
}

export async function deleteRecord(collectionName, id) {
  assertEditableCollection(collectionName);
  await deleteDoc(doc(db, collectionName, id));
}
