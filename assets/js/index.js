let inputBox = document.getElementById("input-box");
let listContainer = document.getElementById("list-container");
function addTask(){
    if (inputBox.value === ''){
        alert("You must write something"); 
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=inputBox.value;
        listContainer.appendChild(li);
    

        let span= document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
    inputBox.value="";
    saveData();
}


let btnEl = document.querySelector(".btn");

function AddTask(){
    console.log('');
}
btnEl.addEventListener('click', AddTask);



/*
///////////////
document.addEventListener('DOMContentLoaded', () => {
  let addButton = document.querySelector('.btn');
  let inputBox = document.getElementById('input-box');
  let listContainer = document.getElementById('list-container');

  function addTask() {
    let task = inputBox.value.trim();
    if (task === '') {
      alert('Please enter a task');
      return;
    }
    let li = document.createElement('li');
    li.textContent = task;
    listContainer.appendChild(li);
    inputBox.value = '';
  }

  addButton.addEventListener('click', addTask);
});

//////////////////////
*/

listContainer.addEventListener("click", function(e){
    if(e.target.tagName=="LI"){
        e.target.classList.toggle("checked");
            saveData();

    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
            saveData();

    }
}, false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML= localStorage.getItem("data");
}
showTask();