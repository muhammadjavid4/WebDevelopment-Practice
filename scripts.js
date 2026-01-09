// // // console.log("Hello, World!");
// // // console.log("This is a sample JavaScript file.");

// // let student={
// //     name: "John Doe",
// //     age: 21,
// //     major: "Computer Science",
// //     cgpa: 8.8,
// //     isPass:true
// // };

// // console.log(student);

// // console.log(student['name']);
// // console.log(student.age);

// // student.age=22;
// // student['cgpa']=9.1;

// // console.log(student);

// // student.semester=5;
// // student['isHosteller']=false;

// // console.log(student);
// // student["name"]="Jane Smith";

// // console.log(student);

// const instagramProfile={
//     username: "john_doe",
//     fullName: "John Doe",
//     bio: "Photographer & Traveler",
//     website: "www.johndoe.com",
//     followers: 1500,
//     following: 300,
//     posts: 75,
//     isVerified: true
// };

// console.log(instagramProfile);
// instagramProfile.followers=10000;
// console.log(instagramProfile);

// let grade=

let marks=prompt("Enter your marks:");
let grade;
if(marks>=0 && marks<=100 && !(marks>='a' && marks<='z') && !(marks>='A' && marks<='Z')){
if(marks>90){
    grade="A+";
}else if(marks>=80 && marks<90){
    grade="A";
}else if(marks>=70 && marks<80){
    grade="B+";
}else if(marks>=60 && marks<70){
    grade="B";
}else if(marks>=50 && marks<60){
    grade="C";
}else{
    grade="F";
}
}
else{
    console.log("Invalid input! Please enter marks between 0 and 100.");
}

console.log("Your grade is: ",grade);
