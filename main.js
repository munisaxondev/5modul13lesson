/*let figure1 = +prompt("add first number");
let figure2 = +prompt("add second number");
let result = prompt("add movement");

switch (result) {
  case "+":
    alert(figure1 + figure2);
    break;
  case "-":
    alert(figure1 - figure2);
    break;
  case "*":
    alert(figure1 * figure2);
    break;
  case "/":
    alert(figure1 / figure2);
    break;
  default:
    alert("wrong way");
}*/

//ex1
/*let mark = prompt("add your mark");
switch (mark) {
  case "5":
    alert("A'lo");
    break;
  case "4":
    alert("Yaxshi");
    break;
  case "3":
    alert("Qoniqarli");
    break;
  case "2":
    alert("Qoniqarsiz");
    break;
  default:
    alert("Noto‘g‘ri baho");}*/


//ex2
   /* let day = prompt("add day name");
switch (day) {
  case "1":
    alert("Dushanba");
    break;
  case "2":
    alert("Seshanba");
    break;
  case "3":
    alert("Chorshanba");
    break;
  case "4":
    alert("Payshanba");
    break;
    case "5":
    alert("Juma");
    break;
    case "6":
    alert("Shanba");
    break;
    case "7":
    alert("Yakshanba");
    break;
  default:
    alert("wrong day");}*/


//ex3
/*let month = prompt("add month name");
switch (month) {
  case "1":
    alert("January");
    break;
  case "2":
    alert("February");
    break;
  case "3":
    alert("March");
    break;
  case "4":
    alert("April");
    break;
    case "5":
    alert("May ");
    break;
    case "6":
    alert("June");
    break;
    case "7":
    alert("July");
    break;
     case "8":
    alert("August ");
    break;
     case "9":
    alert("September ");
    break;
     case "10":
    alert("October");
    break;
     case "11":
    alert("November ");
    break;
     case "12":
    alert("December");
    break;
  default:
    alert("wrong month");}*/

//ex4
/*let figure1 = +prompt("add first number");
let figure2 = +prompt("add second number");
let result = prompt("add movement");

switch (result) {
  case "+":
    alert(figure1 + figure2);
    break;
  case "-":
    alert(figure1 - figure2);
    break;
  case "*":
    alert(figure1 * figure2);
    break;
  case "/":
    alert(figure1 / figure2);
    break;
  default:
    alert("wrong way");}*/


//ex5
/*let season = prompt("add season name");
switch (season) {
  case "1":
    alert("Qish");
    break;
  case "2":
    alert("Bahor");
    break;
  case "3":
    alert("Yoz");
    break;
  case "4":
    alert("Kuz");
    break;
  default:
    alert("wrong season");}*/


 //ex6
/*let transport = prompt("add transport name");
switch (transport) {
  case "Train":
    alert("A rail-based transport system known for its high speed, capacity, and efficiency, making it ideal for long-distance trave");
    break;
  case "Bike":
    alert("A human-powered, two-wheeled vehicle ideal for short-distance, eco-friendly commuting and exercise, particularly popular during warm seasons.");
    break;
  case "Bus":
    alert("A public transport vehicle designed for high-capacity passenger travel along fixed routes, often faster for shorter, urban journeys.");
    break;
  case "Car":
    alert("A personal, four-wheeled vehicle providing maximum flexibility and comfort for daily commuting or travel.");
    break;
  default:
    alert("wrong transport");}*/

//ex7
/*let letter = prompt("add letter");
switch (letter) {
  case "A ":
    alert("Unli harf");
    break;
  case "E":
    alert("Unli harf");
    break;
  case "I":
    alert("Unli harf");
    break;
    case "I":
    alert("Unli harf");
    break;
    case "O":
    alert("Unli harf");
    break;
    case "U":
    alert("Unli harf");
    break;
    case "O'":
    alert("Unli harf");
    break;
  default:
    alert("Undosh harf");}*/


//ex8
/*let day = prompt("add day name");
switch (day) {
  case "1":
    alert("ish kuni");
    break;
  case "2":
    alert("ish kuni");
    break;
  case "3":
    alert("ish kuni");
    break;
  case "4":
    alert("ish kuni");
    break;
    case "5":
    alert("ish kuni");
    break;
    case "6":
    alert("dam olish kuni");
    break;
    case "7":
    alert("dam olish kuni");
    break;
  default:
    alert("wrong day");}*/


    //ex9
    /*let color = prompt("add color number");
switch (color) {
  case "1":
    alert("Red");
    break;
  case "2":
    alert("Green");
    break;
  case "3":
    alert("Yellow");
    break;
  default:
    alert("wrong color");}*/



    //ex10
    /*let subject = prompt("add subject name");
switch (subject) {
  case "Math":
    alert("This classic text provides a comprehensive overview of the development of mathematics, covering thousands of years of human engagement with numbers and concepts.");
    break;
  case "English":
    alert("A widely-used, essential guide for writing English, known for its concise rules on grammar, composition, and style");
    break;
  case "History":
    alert("A classic, accessible text that explores the nature of history, the role of the historian, and how historical facts are interpreted.");
    break;
  default:
    alert("wrong subject");}*/











function soat1 (){
    let now = new Date();


    let soat = now.getHours();
    let minut = now.getMinutes();
    let sekund = now.getSeconds();

    soat = soat < 10 ? "0" + soat : soat;
    minut = minut < 10 ? "0" +minut : minut;
    sekund = sekund < 10 ? "0" + sekund : sekund ;

    document.getElementById("clock").textContent = soat + ":" + minut +":" + sekund;
}
setInterval(soat1, 1000);
