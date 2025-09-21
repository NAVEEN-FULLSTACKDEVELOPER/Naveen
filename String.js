//strings
//length returns the length of the string
neymar="ronaldo"
console.log("ronaldo neymar ".length)

//charat returns the character at the specified position
neymar="ronaldo"
console.log(neymar.charAt(4))

//indexof returns the position of the string at the first occurance
neymar="ronaldo"
console.log(neymar.indexOf("ronaldo"))

// lastIndexOf returns the position of the character at the last occuarance
neymar="ronaldo"
console.log(neymar.lastIndexOf("o"))

//slice returns the substring of the string
Ronaldo="Neymar is the best player in the world"                               
console.log(Ronaldo.slice(7,8))

//toUpperCase change the string to Uppercase
Mbappe="Neymar is best dribbler"
console.log(Mbappe.toUpperCase())

//toLowerCase change the string to lowwercase
Mbappe="NEYMAE IS BEST SKILLER"
console.log(Mbappe.toLowerCase())

//includes it wiil return true if the character or sting is present in current string otherwise it will return false
Messi="Best dribbler"
console.log(Messi.includes("B"))

//split split the sting and converts to array
Messi="Best dribbler"
console.log(Messi.split("i"))

//charcodeAt it will give the ascii value of specified position
var Messi="Best dribbler"
console.log(Messi.charCodeAt(2))

//trim it will remove the whitespace
var Neymar="  Ronaldo is the best Player in history   "
console.log(Neymar.trim())

//replace it will replace the string
var vinicius="Virat Kohli is Best Player"
console.log(vinicius.replace("Player","Fielder"))

//replaceall it will replace all the string 
var vinicius="Virat Kohli is Best Player in the Player"
console.log(vinicius.replaceAll("Player","Fielder"))

//localcompare it will compare two strings based on alphabets

var naveen="ymar juniour"
var neymar="ronaldo santos"
console.log(naveen.localeCompare(neymar))

//trimend it will remove the white space at the end of the string
var naveen="   Neymar juniour  "
console.log(naveen.trimEnd())

//reverseing of an string

let Bellingam="Hello World"
let ney=Bellingam.split('')
ney.reverse()
let reversedstring=ney.join('')
console.log(reversedstring)



//practice
// var Naveen="Neymar is the best player in the world"
// console.log(Naveen.split("t"))





