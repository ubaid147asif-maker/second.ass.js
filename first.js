let number = 7;

if (number % 2 ===0) {
    console.log(number + "is even");
} else {
    console.log(number + "is odd");
}


let number2 = -5;

if (number2 > 0) {
    console.log("positive number");
} else if (number2 < 0) {
    console.log("negative number");
} else {
    console.log("zero");
}

let a = 15;
let b = 20;

if (a > b) {
    console.log("a is bigger");
} else if (a < b) {
    console.log("b is bigger");
} else {
    console.log("Both are equal");
}

let marks = 35;

if (marks > 40) {
    console.log("passed");
} else {
    console.log("failed");
}

let age = 14;

if (age >= 0 && age <= 12) {
    console.log("child");
} else if ( age >= 13 && age <= 17) {
    console.log("Teenager");
} else if ( age >= 18) {
    console.log("adult");
}

let karachi = 38;
let lahore = 42;

if (karachi > lahore) {
    console.log("kaeachi is hottest city");
} else if (lahore > karachi) {
    console.log(" lahore is hottest city")
} else {
    console.log("both city have the same tempreture");
}

let bill = 750;

if (bill >= 1000) {
    console.log("10% discount");
} else if (bill >= 500) {
    console.log("5% discount");
} else {
    console.log("no discount");
}

let battery = 18;

if  (battery >= 50 && battery <= 100) {
    console.log("Battery good");
} else if (battery >= 20 && battery <= 49) {
    console.log("low plug in soon");
} else if (battery < 20) {
    console.log("critical! plug in now!");
}

let day = 6;

if (day >= 1 && day <= 5) {
    console.log("weekday");
} else if (day >= 6 && day <= 7) {
    console.log("weekend");
} else {
    console.log("invalid day");
}

let speed = 95;

if (speed < 60) {
    console.log("safe driving");
} else if (speed >= 60 && speed <= 80) {
    console.log("slight overSpeed");
} else if ( speed >= 83 && speed <= 120) {
    console.log("fine: Rs 500");
} else if ( speed > 120) {
    console.log("heavy fine: 2000 + license cancelled");
}

let units = 150;
let Amount;

if (units <= 100) {
    console.log("Amount = units * 5");
} else if (units <= 300) {
    console.log("Amount = " + (units * 10));
} else {
    bill = units * 20
}

    

    



let username = "student";
let password = "abc123";

if (username !== "student") {
    console.log("user name not found");
} else if (password !== "abc123") {
    console.log("wrong password");
} else {
    console.log("login successful!");
}

let side1 = 5;
let side2 = 5;
let side3 = 8;

if (side1 === side2 && side2 === side3) {
    console.log("Equilateral triangle");
} else if (side1 === side2 || side2 === side3 || side3) {
    console.log("Isosceles triangle");
} else {
    console.log("scalene triangle");
}

let items = 12;
let isMember = false;

if (items >= 10 && isMember) {
    console.log("20% discount");
} else if (items >= 10 && !isMember) {
    console.log("10% discount");
} else if (items < 10 && isMember) {
    console.log("5% discount");
} else {
    console.log("no discount");
}


    



    




