//1


const students = [
    { id: 1, name: "Alice", age: 22, grade: "A", enrolled: true },
    { id: 2, name: "Bob", age: 24, grade: "B", enrolled: false },
    { id: 3, name: "Charlie", age: 21, grade: "A", enrolled: true },
    { id: 4, name: "David", age: 23, grade: "C", enrolled: true },
    { id: 5, name: "Eva", age: 25, grade: "B", enrolled: false }
];





// 1. Print all student names

let names=students.map(s =>s.name);
console.log(names);

// 2. Print all currently enrolled students

let enrolledStudents = students.filter(s=>s.enrolled===true);
console.log(enrolledStudents);


// 3. Find the grade of David

let david = students.find(s=>s.name=== "David");
console.log(david.grade);

//4.create a function to add a new student to the list


function addStudent(id,name,age,grade,enrolled) {
    students.push({ id,name,age,grade,enrolled });
}

addStudent(6, "Shaun", 22, "A", true);
console.log(students);

//5.write a function to remove a student by their id

function removeStudent(id) {
    let index=students.findIndex(s=>s.id===id);

    if (index!==-1) {
        students.splice(index, 1);
    }
}

removeStudent(2);
console.log(students);

//6.Write a function to update the enrollment status of a student



//7.list all the student whose grade is "A"   

let gradeStudents=students.filter(s=>s.grade==="A") 
console.log(gradeStudents);


//8.Calculate the average age of all enrolled students.

