const quizData = [
{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Transfer Markup Language",
"Home Tool Markup Language"
],
answer:"Hyper Text Markup Language"
},
{
question:"Which language is used for styling web pages?",
options:[
"HTML",
"CSS",
"Java",
"Python"
],
answer:"CSS"
},
{
question:"Which language makes a webpage interactive?",
options:[
"HTML",
"CSS",
"JavaScript",
"SQL"
],
answer:"JavaScript"
},
{
question:"Which tag is used to create a hyperlink?",
options:[
"<img>",
"<a>",
"<div>",
"<p>"
],
answer:"<a>"
},
{
question:"Which CSS property changes text color?",
options:[
"background",
"font-size",
"color",
"text-align"
],
answer:"color"
},
{
question:"Node.js is mainly used for?",
options:[
"Frontend",
"Backend",
"Database",
"Operating System"
],
answer:"Backend"
},
{
question:"JSON stands for?",
options:[
"Java Standard Object Notation",
"JavaScript Object Notation",
"Java Source Object Network",
"JavaScript Online Network"
],
answer:"JavaScript Object Notation"
},
{
question:"Which keyword declares a variable in JavaScript?",
options:[
"int",
"var",
"char",
"float"
],
answer:"var"
},
{
question:"Express.js is a?",
options:[
"Database",
"Framework",
"Browser",
"Programming Language"
],
answer:"Framework"
},
{
question:"Which symbol is used for comments in JavaScript?",
options:[
"//",
"<!-- -->",
"#",
"/* */"
],
answer:"//"
}
];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const questionNo = document.getElementById("questionNo");
const options = document.querySelectorAll(".option");
const progressBar = document.getElementById("progressBar");

function loadQuestion(){

questionNo.innerHTML=`Question ${currentQuestion+1} / ${quizData.length}`;

question.innerHTML=quizData[currentQuestion].question;

options.forEach((btn,index)=>{

btn.innerHTML=quizData[currentQuestion].options[index];

btn.disabled=false;

btn.classList.remove("correct","wrong");

});

progressBar.style.width=((currentQuestion+1)/quizData.length)*100+"%";

}

function checkAnswer(button){

options.forEach(btn=>btn.disabled=true);

if(button.innerHTML===quizData[currentQuestion].answer){

button.classList.add("correct");

score++;

}else{

button.classList.add("wrong");

options.forEach(btn=>{

if(btn.innerHTML===quizData[currentQuestion].answer){

btn.classList.add("correct");

}

});

}

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion<quizData.length){

loadQuestion();

}else{

document.querySelector(".quiz-card").innerHTML=`
<h1>🎉 Quiz Completed</h1>

<h2>Your Score : ${score} / ${quizData.length}</h2>

<h2>Percentage : ${(score/quizData.length*100).toFixed(0)}%</h2>

<button onclick="location.reload()">Try Again</button>

<button onclick="window.location='dashboard.html'">
Back to Dashboard
</button>
`;

}

}

loadQuestion();