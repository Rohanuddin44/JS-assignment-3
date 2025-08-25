
// Q-1
var ask = prompt("Enter your age");
if(ask < 13){
    console.log("Child")
}
else if(ask>=13 && ask <=19){
    console.log("teenager")
}
else{
    console.log("adult")
}

// Q-2
var ask = prompt("Enter a number");
if(ask % 2 ){
    alert("Divisiable by 2");
}
else if(ask % 3 ){
    alert("Divisiable by 3")
}else{
    alert("Not divisiable by 2 and 3")
}

// Q-3
var password = prompt("Enter a password");
var match = "saylani123";
if(password === match){
    alert("access granted")
}else{
    alert("access denied")
}


// Q-4
var num = prompt("Enter a two number");
if(num <= 40){
    alert("it`s a smallest number")
}
else if(num >= 40){
    alert("it`s a bigest number")
}else{
    alert("Kindly enter a number")
}

// Q-5
var color =["blue","white","black","grey","red"];
console.log(color);
console.log(color.pop())
console.log(color(0))

// Q-6
var fruits =["apple","banana","orange"]
console.log(fruits);
var add =["apple","banana","orange"]
add.push("grapes");
console.log(add)

// Q-7
var cities =["karachi","lahore","islamabad"];
console.log(cities)
cities.shift()
console.log(cities);


// Q-8
var num = [10, 20, 30, 40, 50];
console.log(num)
num.splice(2,1)
console.log(num)




// Q-9
var num = [100, 200, 300, 400, 500];
console.log(num)
var result = num.slice(1,4)
console.log(result)


// Q-10
// var askUser =prompt("Enter your 1st subject marks") 
// var user =prompt("Enter your 2nd subject marks") 
// var ask =prompt("Enter your 3rd subject marks") 
// var arr =[ ];


// Q-11
var month = prompt("Enter a month number (1-12)");
if(month == 1 || month == 2 || month == 3){
console.log("Winter")
} else if (month == 3 || month == 4 || month == 5) {
    console.log("Spring");
} else if (month == 6 || month == 7 || month == 8) {
    console.log("Summer");
} else if (month == 9 || month == 10 || month == 11) {
    console.log("Autumn");
} else {
    console.log("Kindly enter a correct number of month b/w 1-12");
}





// Q-12
// for(var i=2; i=20; i++){
//     console.log(i)
// }


// Q-13
// var names = ['Ali', 'Sara', 'Ahmed', 'Ayesha'];
// for (var i = 0; i < names.length; i++) {
//     console.log(names[i]);
// }


// Q-14
var num = prompt("Enter a number for multiplication table")
for(var i=1; i<=10;i++){
    console.log(num + "x",+i+"="+(num*i))
}

// Q-15
// var arr =[2, 4, 6, 8, 10];
// for(var i=0; i<arr.length;i++){
//     console.log()
// }

// Q-16
var info = promopt("Enter your name");
if(info === "Alice" || info === "Bob"){
   console.log("Welcome!")
}else{
    console.log("You are not authorized")
}

// Q-17


// Q-18
var fruit = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];
console.log(fruit);
fruit.splice(2,0,"mango")
console.log(fruit)
