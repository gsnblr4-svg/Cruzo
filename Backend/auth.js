// backend/auth.js
const { auth, db } = require("./firebaseAdmin");

// Signup user
const signupUser = async (email, password, role) => {
  try {
    // Create user in Firebase Auth
    const userRecord = await auth.createUser({ email, password });

    // Save role in Firestore
    await db.collection("users").doc(userRecord.uid).set({
      email,
      role,       // 'rider' or 'driver'
      createdAt: new Date(),
    });

    return { uid: userRecord.uid, email, role };
  } catch (error) {
    console.error("Signup Error:", error.message);
    throw error;
  }
};

// Login user (get role from Firestore)
const loginUser = async (email) => {
  try {
    const usersRef = db.collection("users");
    const snapshot = await usersRef.where("email", "==", email).get();

    if (snapshot.empty) throw new Error("No user found with this email");

    const userData = snapshot.docs[0].data();
    return { uid: snapshot.docs[0].id, email, role: userData.role };
  } catch (error) {
    console.error("Login Error:", error.message);
    throw error;
  }
};

module.exports = { signupUser, loginUser };