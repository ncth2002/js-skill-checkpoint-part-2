const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

// เริ่มเขียนโค้ดตรงนี้
const passedStudents = students.filter((student) => student.score > 50);
console.log(passedStudents);
const updatedScores = passedStudents.map((student) => student.score * 1.1);
console.log(updatedScores);
const totalScore = updatedScores.reduce((acc, score) => acc + score, 0);
console.log(totalScore);
console.log(`Total score is ${totalScore}`);
