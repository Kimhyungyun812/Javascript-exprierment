// [문제 1]

class Animal {
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }
    speak () {
        console.log(`${this.name}: ${this.sound}`);
    }
}

const dog = new Animal("개", "bow-wow");
dog.speak();

// [문제 2]

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    area() {
        const totalArea = this.width * this.height;
        console.log(`면적: ${totalArea}`);
    }
    revise(newWidth, newHeigth) {
        this.width = newWidth;
        this.height = newHeigth;
        const reviseArea = this.width * this.height;
        console.log(`변경 후 면적: ${reviseArea}`);
    }
}

const a = new Rectangle(5, 10);
a.area();

const b = new Rectangle(5, 10);
b.revise(5, 15);

// [문제 3]

function merge(first, ...args) {
    let sum = first;
    for (let arg of args) {
        sum += arg;
    }
    return sum;
}

const sumAll = merge(1, 2, 3, 4, 5); 
console.log('합계 :', sumAll);

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const mergeArray = [...arr1, ...arr2];
console.log('병합된 배열:', mergeArray);


// [문제 4]
const user = {
    name: '홍길동',
    age: '30',
    location: 'Korea'
};

const { name, age } = user;
console.log(`${name}은 ${age}살입니다.`);


function amerge(first, ...args){
console.log(`첫 번째 요소: ${first}`);
console.log(`나머지 요소: `, args);
}

amerge(1, 2, 3, 4, 5);

// [문제 5]


const students = {
    names: ['유관순', '홍길동', '장보고'],
    scores: [90, 80, 70]
}

const { names, ages, scores } = students;

console.log('학생이름:', names);
console.log('학생 점수:', scores);
