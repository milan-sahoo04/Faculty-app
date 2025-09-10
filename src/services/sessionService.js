import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../utils/firebase";

const SESSIONS_COLLECTION = "sessions";

export const createSession = async (sessionData) => {
  try {
    const docRef = await addDoc(collection(db, SESSIONS_COLLECTION), {
      ...sessionData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error creating session:", error);
    throw error;
  }
};

export const updateSession = async (sessionId, sessionData) => {
  try {
    const sessionRef = doc(db, SESSIONS_COLLECTION, sessionId);
    await updateDoc(sessionRef, {
      ...sessionData,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error updating session:", error);
    throw error;
  }
};

export const deleteSession = async (sessionId) => {
  try {
    const sessionRef = doc(db, SESSIONS_COLLECTION, sessionId);
    await deleteDoc(sessionRef);
  } catch (error) {
    console.error("Error deleting session:", error);
    throw error;
  }
};

export const getSessions = async (filters = {}) => {
  try {
    let q = query(collection(db, SESSIONS_COLLECTION), orderBy("date", "desc"));

    if (filters.facultyId) {
      q = query(q, where("facultyId", "==", filters.facultyId));
    }

    if (filters.batch) {
      q = query(q, where("batch", "==", filters.batch));
    }

    if (filters.category) {
      q = query(q, where("category", "==", filters.category));
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error getting sessions:", error);
    throw error;
  }
};

export const getSessionsByDateRange = async (
  startDate,
  endDate,
  filters = {}
) => {
  try {
    let constraints = [
      where("date", ">=", startDate),
      where("date", "<=", endDate),
      orderBy("date", "desc"),
    ];

    if (filters.facultyId) {
      constraints.push(where("facultyId", "==", filters.facultyId));
    }

    const q = query(collection(db, SESSIONS_COLLECTION), ...constraints);
    const querySnapshot = await getDocs(q);

    let sessions = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Client-side filtering for additional filters
    if (filters.batch) {
      sessions = sessions.filter((session) => session.batch === filters.batch);
    }

    if (filters.category) {
      sessions = sessions.filter(
        (session) => session.category === filters.category
      );
    }

    return sessions;
  } catch (error) {
    console.error("Error getting sessions by date range:", error);
    throw error;
  }
};

export const getSessionById = async (sessionId) => {
  try {
    const docRef = doc(db, SESSIONS_COLLECTION, sessionId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
      };
    } else {
      throw new Error("Session not found");
    }
  } catch (error) {
    console.error("Error getting session:", error);
    throw error;
  }
};
