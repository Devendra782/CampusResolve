import { db, storage } from "@/firebase/config";
import { 
  collection, 
  addDoc, 
  updateDoc, 
  setDoc,
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// Priority Mapping based on requirements
export const getPriorityByCategory = (category) => {
  const mapping = {
    "Security": "Critical",
    "Internet / IT": "High",
    "Infrastructure": "Medium",
    "Hostel": "Medium",
    "Academic": "Low",
    "Library": "Low",
  };
  return mapping[category] || "Low";
};

// User Operations
export const createUserProfile = async (userId, data) => {
  await setDoc(doc(db, "users", userId), {
    ...data,
    updatedAt: serverTimestamp(),
  }, { merge: true });
};

// Complaint Operations
export const submitComplaint = async (complaintData, imageFile) => {
  let imageURL = null;
  
  if (imageFile) {
    const storageRef = ref(storage, `complaints/${Date.now()}_${imageFile.name}`);
    const snapshot = await uploadBytes(storageRef, imageFile);
    imageURL = await getDownloadURL(snapshot.ref);
  }

  const priority = getPriorityByCategory(complaintData.category);

  const docRef = await addDoc(collection(db, "complaints"), {
    ...complaintData,
    imageURL,
    priority,
    status: "Pending",
    resolutionNotes: "",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return docRef.id;
};

export const getStudentComplaints = async (userId) => {
  const q = query(
    collection(db, "complaints"),
    where("userId", "==", userId)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getAllComplaints = async () => {
  const q = query(collection(db, "complaints"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getComplaintById = async (id) => {
  const docRef = doc(db, "complaints", id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
};

export const updateComplaintStatus = async (id, status, notes) => {
  const docRef = doc(db, "complaints", id);
  await updateDoc(docRef, {
    status,
    resolutionNotes: notes,
    updatedAt: serverTimestamp(),
  });
};