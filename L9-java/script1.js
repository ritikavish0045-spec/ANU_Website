const student = [
    { name:"Ritika", score:85},
    { name: "Anuu", score: 72},
];
function printRoster(list){
    list.forEach((student) =>{
        console.log('${student.name}:${student.score}');
    });
}
printRoster(students);+

