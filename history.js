const historyList = document.getElementById("historyList");

let history = JSON.parse(localStorage.getItem("history")) || [];

function loadHistory(){

if(history.length===0){

historyList.innerHTML="<h3>No History Available</h3>";

return;

}

historyList.innerHTML="";

history.reverse().forEach(item=>{

historyList.innerHTML+=`

<div class="history-item">

<h3>❓ ${item.question}</h3>

<p>💡 ${item.answer}</p>

<hr>

</div>

`;

});

}

function clearHistory(){

localStorage.removeItem("history");

location.reload();

}

function logout(){

localStorage.clear();

window.location="login.html";

}

loadHistory();