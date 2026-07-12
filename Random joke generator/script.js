const jokes = [
  "Teacher: Beta 2+2 kitna hota hai? Student: Sir, aap kitna karwana chahte ho?",
  "Doctor: Tumhe neend kyun nahi aati? Patient: Kyunki main so nahi pata!",
  "Pati: Tum ro kyun rahi ho? Patni: Serial me hero mar gaya. Pati: To? Patni: Agle episode me wapas aa jayega isliye!",
  "Main: Mummy bhook lagi hai Mummy: Beta fridge me dekh lo Fridge: Main bhi khaali hu",
  "Exam me question: Mobile ke 3 fayde likho Maine likhe: 1. Timepass 2. Reels 3. Copy karna"
];

function newJoke() {
  const randomIndex = Math.floor(Math.random() * jokes.length);
  document.getElementById("joke").innerText = jokes[randomIndex];
}