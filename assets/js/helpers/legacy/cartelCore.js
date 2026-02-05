// snacks > security

const cartelAuth = {
  username: "cartel_admin",
  password: "crunchy123",

  questions: [
    { q: "Where does Don Dorito live?", answer: "tortillaville" },
    { q: "What is Nacho King's favourite snack?", answer: "cheesynachos" },
    { q: "What sport does Captain Crunch obsess over?", answer: "fantasyfootball" },
    { q: "What streaming service does Lady Lays always suggest?", answer: "netflix" },
    { q: "Who does Big Poppa Pringle argue is the GOAT?", answer: "jordan" },
    { q: "Who does Lil Cheddar argue is the GOAT?", answer: "lebron" },
    { q: "Where was the Cartel's first meeting held?", answer: "vendingmachine" },
    { q: "What drink powers late-night meetings?", answer: "energydrink" },
    { q: "Who always forgets the meeting password?", answer: "crispychip" },
    { q: "What is the Cartel's unofficial motto?", answer: "snacksbeforesecurity" }
  ]
};

function checkLogin(user, pass, input, answer, positions) {
  let expected = "";
  positions.forEach(p => {
    expected += answer.charAt(p - 1);
  });

  return (
    user === cartelAuth.username &&
    pass === cartelAuth.password &&
    input === expected
  );
}
