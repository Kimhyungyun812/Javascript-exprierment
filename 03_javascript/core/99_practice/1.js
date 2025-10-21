const names = ['호랑이', '기린', '늑대'];

//for 반복문
for(let i = 0; i < names.length; i++) {
    console.log(names[i]);
}

names.forEach((name, index, array) => {
    console.log(`${index + 1}번째 이름: ${name}`);
})

var n = 1 ;
while (n < 10) {
    if (n % 2 == 1) {
        console.log(n);
    };
    n++;
};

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

 const students = [
    { firstName: '길동', lastName: '홍', score: 60 },
    { firstName: '보고', lastName: '장', score: 70 }
];

console.log(makeFullName(students));

function makeFullName(arr){
    return arr.map(student => {
        return {
            name: student.lastName + student.firstName,
            score: student.score
        };
    });
}