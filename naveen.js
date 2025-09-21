// let variable=(a,b)=>{
//   return a+b;
// }
// console.log(variable(2,3))

// //arrow function
// let name=(a,b)=> a+b
// console.log(name(2,3))


// (function(){
//   console.log("Run immediately");
// })();

// (function(){
//   console.log("Run immediately");     
// })();


// setTimeout(()=>{
//   console.log("this will be executed")  
// },2000)


function greet(a){
console.log("Hello, "+a)
}
greet("Alice!")

let variable=function(a){
console.log("Hello, "+a)
}
variable("Alice!")

let exmp=(a)=>{
console.log(`Hello,${a}`)
}
exmp("Alice!")


function even(a){
  if(a%2==0){
    console.log("true")
  }
  else{
    console.log("false")
  }
}
even(4)    


let odd=function(a){
  if(a%2==0){
    console.log("true")
  }
  else{
    console.log("false")
  }
}
odd(7)

// let ode=(a)=>{
//   if(a%2==0){
//     console.log("true")
//   }
//   else{
//     console.log("false")
//   }
// }

let oder = (a) => console.log(a % 2 === 0);    

let naveen="hello"

let array=naveen.split('')
console.log(array)

let reversearrray=array.reverse()
console.log(reversearrray)

let joinarray=reversearrray.join('')
console.log(joinarray)

// function name(a){
//   console.log(a.split('').reverse().join(''))
// }
// name("Alice")

let name=(a)=>{
  console.log(a.split('').reverse().join(''))
}
name("Naveen")




function tyu(space){
  if(space==space.split('').reverse().join('')){
    console.log("yes")
  }
  else{
    console.timeLog("No")
  }
}
tyu(malayalam)




