// const firebaseConfig = {
//   apiKey: "AIzaSyBZNw4VD8KgzE8foeJNEdSlwxeSMzRru2U",
//   authDomain: "mypeopleproject-489b9.firebaseapp.com",
//   databaseURL: "https://mypeopleproject-489b9-default-rtdb.firebaseio.com",
//   projectId: "mypeopleproject-489b9",
//   storageBucket: "mypeopleproject-489b9.appspot.com",
//   messagingSenderId: "1020290509520",
//   appId: "1:1020290509520:web:edc62db32113fa12420cd5",
//   measurementId: "G-JG281MNM7J",
// };

// const app = firebase.initializeApp(firebaseConfig);
// const database = firebase.database();

// // ==========================
// //       SELECT INPUTS
// // ==========================
// const nameInput = document.getElementById("name");
// const jobInput = document.getElementById("job");
// const mohInput = document.getElementById("moh");
// const nots = document.getElementById("nots");
// const addBtn = document.getElementById("addBtn");
// const table = document.getElementById("table");

// // ==========================
// //   LOAD DATA FROM FIREBASE
// // ==========================
// window.onload = function () {
//   database.ref("people").on("value", (snapshot) => {
//     table.innerHTML = `
//         <tr>
//           <th>الاسم</th>
//           <th>الوظيفة</th>
//           <th>المحافظة</th>
//           <th>ملاحظات</th>
//         </tr>
//       `;
//     const data = snapshot.val();
//     if (data) {
//       Object.values(data).forEach((person) => addRowToTable(person));
//     }
//   });
// };

// // ==========================
// //     BUTTON CLICK EVENT
// // ==========================
// addBtn.addEventListener("click", function () {
//   if (!nameInput.value || !jobInput.value || !mohInput.value || !nots.value)
//     return;

//   const person = {
//     name: nameInput.value,
//     age: jobInput.value,
//     city: mohInput.value,
//     nots: nots.value,
//   };

//   // SAVE TO FIREBASE
//   database.ref("people").push(person);

//   // CLEAR INPUTS
//   nameInput.value = "";
//   jobInput.value = "";
//   mohInput.value = "";
//   nots.value = "";
// });

// // ==========================
// //   FUNCTION ADD TABLE ROW
// // ==========================
// function addRowToTable(person) {
//   const row = table.insertRow();
//   row.innerHTML = `
//       <td>${person.name}</td>
//       <td>${person.age}</td>
//       <td>${person.city}</td>
//       <td>${person.nots}</td>
//     `;
// }
