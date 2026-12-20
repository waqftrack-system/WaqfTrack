import { db, auth } from "./firebase-config.js";

import { collection, doc, writeBatch } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import { signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

document.getElementById("contributionForm").addEventListener("submit", async function(event) {
    

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let project = document.getElementById("project").value;
    let amount = Number(document.getElementById("amount").value);

    if (name.trim() === "" || email.trim() === "" ||
        project === "" || !Number.isFinite(amount) || amount < 1) {
        alert("Please complete all fields correctly.");
        return;
    }

    let contribution = {
    project: project,
    amount: amount,
    date: new Date().toLocaleString()
};

    try {
        if (!auth.currentUser) {
    await signInAnonymously(auth);
}
   const publicRef = doc(collection(db, "contributions"));

const privateRef = doc(
    db, "users", auth.currentUser.uid,
    "history", publicRef.id
);

const batch = writeBatch(db);

batch.set(publicRef, contribution);

batch.set(privateRef, {
    name: name,
    email: email,
    project: project,
    amount: amount,
    date: contribution.date
});

await batch.commit();

    alert("Simulated Waqf Contribution Successful! Thank you, " + name);

    document.getElementById("contributionForm").reset();

} catch (error) {
    console.error("Error saving contribution:", error);
    alert("Contribution could not be saved. Please try again.");
}
    

});