// [문제 2-1]

var a = 10;
var b = 20;

var n = {
    getInfo: function () {
        if (a > b) {
            console.log(`최소값 ${b}`);
            console.log(`최대값 ${a}`);
        } else {
            console.log(`최소값 ${a}`);
            console.log(`최대값 ${b}`);
        }
    }
};

n.getInfo();


var n = {
    a: 10,
    b: 20,
    getInfo: function () {
        if (this.a > this.b) {
            console.log(`최소값 ${this.b}`);
            console.log(`최대값 ${this.a}`);
        } else {
            console.log(`최소값 ${this.a}`);
            console.log(`최대값 ${this.b}`);
        }
    }
};

n.getInfo();

// [문제 2-2]

var a = 10;
var b = 20;
function min (a , b) {
    if (a < b) {
        return a;
    
    } else {
        return b;
    }
}

function max (a , b) {
    if (a > b) {
        return a;

    } else {
        return b;
    };
};

 console.log(`최소값 ${min(10, 20)}`);
 console.log(`최대값 ${max(10, 20)}`);


 // [문제 3-2]
 function Calculator() {
    this.a = 10;
    this.b = 20;
    this.getInfo = function () {
        var sum = this.a + this.b;
        var multi = this.a * this.b;
        return {
            sum : sum,
            multi : multi
        };
    };
 };

var calc = new Calculator();

var result = calc.getInfo();

console.log("합:", result.sum);
console.log("곱:", result.multi);

// [문제 4-2]
let numbers = [20, 100, 37, 54, 88, 9];
let strings = ['wow', 'js', 'party', 'hello'];

numbers.sort((a, b) => a - b);
console.log(numbers);

numbers.sort((a, b) => b - a);
console.log(numbers);

strings.sort();
console.log(strings);

strings.sort((a, b) => b.localeCompare(a));
console.log(strings);

// [문제 5-1]

function Student(firstName, lastName, score){
  this.firstName = firstName;
  this.lastName = lastName;
  this.score = score;
}

const studentList = [
  new Student('길동', '홍', 60),
  new Student('보고', '장', 70),
  new Student('관순', '유', 80)
];

sortFromScore(studentList);
console.log(studentList);
console.log(makeFullName(studentList));

function sortFromScore (arr) {
    return arr.sort((a, b) => a.score - b.score);
}

function makeFullName(arr){
    return arr.map(student => {
        return {
            name: student.lastName + student.firstName,
            score: student.score
        }
    })
}