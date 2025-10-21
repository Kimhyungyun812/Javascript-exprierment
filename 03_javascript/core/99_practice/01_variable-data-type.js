// [문제1]

let name =  '홍길동';
var age;
var address;

age = 10;
address = 'Seoul';

console.log(name);
console.log(age);
console.log(address);


console.log(typeof name);
console.log(typeof age);
console.log(typeof address);

// [문제2]
var student = {
    names : '또치',
    studentId : 25,
    major : 'computer'};
    
console.log(student);

student.year = 5;

console.log(student);

delete student.major;

console.log(student);

// [문제3]
var foods = ['사과', '바나나', '옥수수', '고기', '김치'];
console.log(foods);

foods.push('탕수육');
console.log(foods);
foods.pop();
console.log(foods);
foods.shift();
console.log(foods);
foods.unshift('밥');
console.log(foods);

// [문제4]
var num = [10, 20, 30, 40, 50];

const double = [];

num.forEach(num => double.push(num * 2));

console.log(num);
console.log(double);

// [문제5]

var student = [
    { name : "홍길동", grade : "1학년", score : 75 },
    { name : "김철수", grade : "1학년", score : 80 },
    { name : "안복민", grade : "1학년", score : 90 }
];
student.forEach (students => {
    console.log(`이름: ${students.name},`, `학년: ${students.grade},`, `점수: ${students.score}`);    
});


