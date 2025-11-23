// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDs0VNiOAznCyeFW09UNd6kKip786i7SRk",
  authDomain: "contact-form-c3f09.firebaseapp.com",
  projectId: "contact-form-c3f09",
  storageBucket: "contact-form-c3f09.firebasestorage.app",
  messagingSenderId: "469805770944",
  appId: "1:469805770944:web:9ed60d3cffbc1e3715e525"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firestore database
const db = firebase.firestore();

// Save Data function
function saveData(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    db.collection("students")
      .add({
        name,
        email,
        message,
        timestamp: new Date()
      })
      .then(() => {
        alert("Message Sent!");

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  } else {
    alert("Please fill all fields!");
  }
}
