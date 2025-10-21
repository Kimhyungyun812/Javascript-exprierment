// [문제1]

var age;
age = 17;
if (age < 18) {
    console.log('관람 불가');
} else {
    console.log('관람 가능');
}

// [문제2]
var score;
score = 55;
if (score >= 80) {
    score = score + 10;
    console.log(score);
} else if (score >= 50 || score < 80) {
    score = score + 5;
    console.log(score);
}

// [문제3]
var month;
month = 9;
switch (month) {
    case 3:
    case 4:
    case 5:
        var season = 'Spring';
        console.log(season);
        break;
    case 6:
    case 7:
    case 8:
        var season = 'Summer';
        console.log(season);
        break;
    case 9:
    case 10:
    case 11:
        var season = 'Fall';
        console.log(season);
        break;
    case 12:
    case 1:
    case 2:
        var season = 'Winter';
        console.log(season);
        break;
}

// [문제 5]
var n;
for (n = 1; n <= 10; n++) {
    if (n % 2 == 1) {
        console.log(n);
    };
};

var n = 1;
while (n < 10) {
    if (n % 2 === 1) {
        console.log(n);
    }
    n++;
}

// [문제6]
var n;
for (n = 1; n <= 20; n++) {
    if (n % 5 != 0) {
        console.log(n);
    }
}

var n = 1;
while (n <= 20) {
    if(n % 5 != 0) {
        console.log(n);
    }
    n++;
}

// [문제7]
var n = 1;
while (n <= 50) {
    if (n <= 30) {
        console.log(n);
    };
    n++;
};
