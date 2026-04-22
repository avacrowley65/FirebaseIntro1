// console.log(firebase);

// TASK 1

// store team details in object format
  let real_madrid = {
    name: "Real Madrid",
    city: "Madrid",
    country: "Spain",
    top_scorers: ["Ronaldo", "Benzema", "Hazard"],
    worldwide_fans: 798
  };

  let barcelona = {
    name: "Barcelona",
    city: "Barcelona",
    country: "Spain",
    top_scorers: ["Messi", "Suarez", "Puyol"],
    worldwide_fans: 738
  };

  let manchester_united = {
    name: "Manchester United",
    city: "Manchester",
    country: "England",
    top_scorers: ["Cantona", "Rooney", "Ronaldo"],
    worldwide_fans: 755
  };

  let manchester_city = {
    name: "Manchester City",
    city: "Manchester",
    country: "England",
    top_scorers: ["Sterling", "Aguero", "Haaland"],
    worldwide_fans: 537
  };

  let brazil = {
    name: "Brazil National Team",
    city: "Not applicable",
    country: "Brazil",
    top_scorers: ["Ronaldinho", "Cafu", "Bebeto"],
    worldwide_fans: 950
  };

  let argentina = {
    name: "Argentina National Team",
    city: "Not applicable",
    country: "Argentina",
    top_scorers: ["Messi", "Batistuta", "Maradona"],
    worldwide_fans: 888
  };

  let atletico_madrid = {
    name: "Atletico Madrid",
    city: "Madrid",
    country: "Spain",
    top_scorers: ["Aragones", "Griezmann", "Torez"],
    worldwide_fans: 400
  };


  // save the teams into the DB in a collection called teams
  // db.collection("teams")
   // .add(real_madrid)
   // .then(() => {
  //    alert("New team added!");
  //  });


    // db.collection("teams")
    // .add(barcelona)
//.then(() => {
     // alert("New team added!");
    //});


   //   db.collection("teams")
   // .add(manchester_united)
   // .then(() => {
    //  alert("New team added!");
    // });


     // db.collection("teams")
   // .add(manchester_city)
   // .then(() => {
   //   alert("New team added!");
   // });


    //  db.collection("teams")
   // .add(brazil)
   // .then(() => {
   //   alert("New team added!");
   // });


     // db.collection("teams")
   // .add(argentina)
   // .then(() => {
     // alert("New team added!");
   // });


  // db.collection("teams")
   // .add(atletico_madrid)
   // .then(() => {
   //   alert("New team added!");
   // });
   
// TASK 2

/* // 1. Show all teams in Spain
function show_teams_spain() {
  // data retrieval
  db.collection("teams")
    .where("country", "==", "Spain")
    .get()
    .then((mydata) => {
      let docs = mydata.docs;
      let html = ``;
      //   loop though the docs array
      docs.forEach((d) => {
        // console.log(d.data().name);
        html += `<p class="p-3">${d.data().name} is based in ${d.data().city}, ${d.data().country}.<span class="subtitle m-4">${d.id}</span> 
        <button class="button is-danger is-pulled-right" onclick="del_doc('${d.id}')">X</button></p>`;
      });
      //   console.log(html);
      // show on index.html
      document.querySelector("#results").innerHTML = html;
    });
}
show_teams_spain(); */

/* // 2. Show all teams in Madrid, Spain
function show_teams_madrid() {
  // data retrieval
  db.collection("teams")
    .where("city", "==", "Madrid")
    .get()
    .then((mydata) => {
      let docs = mydata.docs;
      let html = ``;
      //   loop though the docs array
      docs.forEach((d) => {
        // console.log(d.data().name);
        html += `<p class="p-3">${d.data().name} is based in ${d.data().city}, ${d.data().country}.<span class="subtitle m-4">${d.id}</span> 
        <button class="button is-danger is-pulled-right" onclick="del_doc('${d.id}')">X</button></p>`;
      });
      //   console.log(html);
      // show on index.html
      document.querySelector("#results").innerHTML = html;
    });
  }
  show_teams_madrid(); */
/* 
  // 3. Show all national teams
  function show_national_teams() {
  // data retrieval
  db.collection("teams")
    .where("city", "==", "Not applicable")
    .get()
    .then((mydata) => {
      let docs = mydata.docs;
      let html = ``;
      //   loop though the docs array
      docs.forEach((d) => {
        // console.log(d.data().name);
        html += `<p class="p-3">${d.data().name} is from ${d.data().country}.<span class="subtitle m-4">${d.id}</span> 
        <button class="button is-danger is-pulled-right" onclick="del_doc('${d.id}')">X</button></p>`;
      });
      //   console.log(html);
      // show on index.html
      document.querySelector("#results").innerHTML = html;
    });
  }
  show_national_teams();
 */
 /*  // 4. Show all teams that are not in Spain
  function show_teams_not_spain() {
  // data retrieval
  db.collection("teams")
    .where("country", "!=", "Spain")
    .get()
    .then((mydata) => {
      let docs = mydata.docs;
      let html = ``;
      //   loop though the docs array
      docs.forEach((d) => {
        // console.log(d.data().name);
        html += `<p class="p-3">${d.data().name} is based in ${d.data().country}.<span class="subtitle m-4">${d.id}</span> 
        <button class="button is-danger is-pulled-right" onclick="del_doc('${d.id}')">X</button></p>`;
      });
      //   console.log(html);
      // show on index.html
      document.querySelector("#results").innerHTML = html;
    }); 
  }
  show_teams_not_spain(); 

  // 5. Show all teams that are not in Spain or England
function show_teams_not_spain_england() {
  // data retrieval
  db.collection("teams")
    .where("country", "not-in", ["Spain", "England"])
    .get()
    .then((mydata) => {
      let docs = mydata.docs;
      let html = ``;
      //   loop though the docs array
      docs.forEach((d) => {
        // console.log(d.data().name);
        html += `<p class="p-3">${d.data().name} is based in ${d.data().country}.<span class="subtitle m-4">${d.id}</span> 
        <button class="button is-danger is-pulled-right" onclick="del_doc('${d.id}')">X</button></p>`;
      });
      //   console.log(html);
      // show on index.html
      document.querySelector("#results").innerHTML = html;
    });
  }
show_teams_not_spain_england(); 

// 6. Show all teams in Spain with more than 700M fans
function show_teams_spain_700m() {
  // data retrieval
  db.collection("teams")
    .where("country", "==", "Spain")
    .where("worldwide_fans", ">", 700)
    .get()
    .then((mydata) => {
      let docs = mydata.docs;
      let html = ``;
      //   loop though the docs array
      docs.forEach((d) => {
        // console.log(d.data().name);
        html += `<p class="p-3">${d.data().name} is based in ${d.data().country} and has ${d.data().worldwide_fans}M worldwide fans.<span class="subtitle m-4">${d.id}</span> 
        <button class="button is-danger is-pulled-right" onclick="del_doc('${d.id}')">X</button></p>`;
      });
      //   console.log(html);
      // show on index.html
      document.querySelector("#results").innerHTML = html;
    });
  }
  show_teams_spain_700m();

  // 7. Show all teams with a number of fans in the range of 500M and 600M 
function show_teams_500_600m() {
  // data retrieval
  db.collection("teams")
    .where("worldwide_fans", ">=", 500)
    .where("worldwide_fans", "<=", 600)
    .get()
    .then((mydata) => {
      let docs = mydata.docs;
      let html = ``;
      //   loop though the docs array
      docs.forEach((d) => {
        // console.log(d.data().name);
        html += `<p class="p-3">${d.data().name} has ${d.data().worldwide_fans}M worldwide fans.<span class="subtitle m-4">${d.id}</span> 
        <button class="button is-danger is-pulled-right" onclick="del_doc('${d.id}')">X</button></p>`;
      });
      //   console.log(html);
      // show on index.html
      document.querySelector("#results").innerHTML = html;
    });
  }
  show_teams_500_600m();

  // 8. Show all teams where Ronaldo is a top scorer
function show_teams_ronaldo() {
  // data retrieval
  db.collection("teams")
    .where("top_scorers", "array-contains", "Ronaldo")
    .get()
    .then((mydata) => {
      let docs = mydata.docs;
      if (docs.length == 0) {
        document.querySelector("#results").innerHTML = `<p class="p-3">No results!</p>`;
        return;
      }
      let html = ``;
      //   loop though the docs array
      docs.forEach((d) => {
        // console.log(d.data().name);
        html += `<p class="p-3">${d.data().name} has Ronaldo as a top scorer.<span class="subtitle m-4">${d.id}</span> 
        <button class="button is-danger is-pulled-right" onclick="del_doc('${d.id}')">X</button></p>`;
      });
      //   console.log(html);
      // show on index.html
      document.querySelector("#results").innerHTML = html;
    });
  }
  show_teams_ronaldo();

  // 9. Show all teams where Ronaldo,  Maradona, or Messi is a top scorer
  function show_teams_scorers() {
  db.collection("teams")
    .where("top_scorers", "array-contains-any", ["Ronaldo", "Maradona", "Messi"])
    .get()
    .then((mydata) => {
      let docs = mydata.docs;
      if (docs.length == 0) {
        document.querySelector("#results").innerHTML = `<p class="p-3">No results!</p>`;
        return;
      }
      let html = ``;
      //   loop though the docs array
      docs.forEach((d) => {
        // console.log(d.data().name);
        html += `<p class="p-3">${d.data().name} has Ronaldo, Maradona, or Messi as a top scorer.<span class="subtitle m-4">${d.id}</span> 
        <button class="button is-danger is-pulled-right" onclick="del_doc('${d.id}')">X</button></p>`;
      });
      //   console.log(html);
      // show on index.html
      document.querySelector("#results").innerHTML = html;
    });
  }
  show_teams_scorers(); */

  // TASK 3

  // 3a. updating existing data

// Update worldwide fans and team name for Real Madrid
/* db.collection("teams")
  .doc("nWepyTXD07meFtVBmJM7")
  .update({
    worldwide_fans: 811,
    name: "Real Madrid FC",
  }); */

// Update worldwide fans and team name for Barcelona
/* db.collection("teams")
  .doc("4IIVyx9VIUFmeFdCLp9I")
  .update({
    worldwide_fans: 747,
    name: "FC Barcelona",
  });
 */
// Update Real Madrid top scorers
/* db.collection("teams")
  .doc("nWepyTXD07meFtVBmJM7")
  .update({
    top_scorers: firebase.firestore.FieldValue.arrayRemove("Hazard"),
  });
db.collection("teams")
  .doc("nWepyTXD07meFtVBmJM7")
  .update({
    top_scorers: firebase.firestore.FieldValue.arrayUnion("Crispo"),
  }); */

// Update Barcelona top scorers
/* db.collection("teams")
  .doc("4IIVyx9VIUFmeFdCLp9I")
  .update({
    top_scorers: firebase.firestore.FieldValue.arrayRemove("Puyol"),
  }); */

/* db.collection("teams")
  .doc("4IIVyx9VIUFmeFdCLp9I")
  .update({
    top_scorers: firebase.firestore.FieldValue.arrayUnion("Deco"),
  }); */
 
// 3b. Adding new fields to existing documents

/* let color = {
  real_madrid: {
    home: "White",
    away: "Black",
  },
  barcelona: {
    home: "Red",
    away: "Gold",
  },
}; */

/* db.collection("teams")
  .doc("nWepyTXD07meFtVBmJM7")
  .update({
    color: color.real_madrid,
  });

db.collection("teams")
  .doc("4IIVyx9VIUFmeFdCLp9I")
  .update({
    color: color.barcelona,
  }); */

  // Updating the jersey colors
/* db.collection("teams")
  .doc("nWepyTXD07meFtVBmJM7")
  .update({
    "color.away": "Purple",
  });

db.collection("teams")
  .doc("4IIVyx9VIUFmeFdCLp9I")
  .update({
    "color.away": "Pink",
  });
 */