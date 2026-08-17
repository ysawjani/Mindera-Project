// 1. SELECT ELEMENTS
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const themeBtn = document.getElementById("theme-toggle");
const clearBtn = document.getElementById("clear");
//localStorage.clear()
let storedKeys = localStorage.getItem("keys");
let storedDictionary


if (storedKeys) {
  storedDictionary = JSON.parse(storedKeys)
} else {
  storedDictionary = {}
}

  
// 2. THEME TOGGLE LOGIC
themeBtn.addEventListener("click", () => {
  // TASK: Check if the body has the 'dark' theme.
  // If it does, remove it. If it doesn't, add it.
  // Hint: document.body.setAttribute('data-theme', 'dark')
  const current_theme = document.body.getAttribute('data-theme')
  if (current_theme == 'dark'){
    document.body.removeAttribute('data-theme')
  } else{
    document.body.setAttribute('data-theme', 'dark')
  }
});

clearBtn.addEventListener("click", () => {
  storedDictionary = {}
  updateStorage(storedDictionary)
  document.querySelector("ul").remove()
  localStorage.clear()

});

function display_localstorage(storedDictionary) {
  const keys = Object.keys(storedDictionary)
  for (let i = 0; i < keys.length; i++) {
    const text = storedDictionary[keys[i]]["text"]
    if (text != "") {
      displayTask(keys[i], text); 
    }
  }
}

function updateStorage(storedDictionary) {
  //localStorage.setItem("tasks", JSON.stringify(storedArray)) //.join("////"))
  localStorage.setItem("keys", JSON.stringify(storedDictionary))
}


function addTask(storedDictionary) {
  const taskText = taskInput.value;
  
  let randomNum = Math.random();
  console.log(randomNum); 

  storedDictionary[randomNum] = {
    "text": taskText,
    "strike": "no"
  }

  //storedArray.push(taskText)

  updateStorage(storedDictionary)
  displayTask(randomNum, taskText)
}



// 3. ADD TASK FUNCTION
function displayTask(randomNum, taskText) {
  if (taskText === "") {
    //alert("Cannot Add Empty Tasks")

    const input = document.querySelector('#task-input');

    input.classList.add('error-input');
      
    return; // Don't add empty tasks
  } else {
    const input = document.querySelector('#task-input');
    input.classList.remove('error-input');
  }
    

  // TASK: Create a new <li> element
  // TASK: Set the innerHTML to include the taskText and a "Delete" button
  // TASK: Append the <li> to the taskList
  const li = document.createElement("li")

  

  li.innerHTML = `
    <span id="${randomNum}">${taskText}</span>
    <button class='delete-btn'> Delete </button>
    `

  const span = li.querySelector("span")
    
  if (storedDictionary[randomNum]["strike"] == "yes") {
    span.style.textDecoration = "line-through"
    span.style.opacity = "0.5"

  }

  const deleteBtn = li.querySelector(".delete-btn")
  //console.log(li)

  deleteBtn.addEventListener("click", () =>{
    li.remove()
    delete storedDictionary[randomNum]
    updateStorage(storedDictionary)

  })

  
  span.addEventListener("click", () => {
    if (storedDictionary[randomNum]["strike"] == "no") {
      span.style.textDecoration = "line-through"
      span.style.opacity = "0.5"
      console.log(span.style)
      storedDictionary[randomNum]["strike"] = "yes"
      updateStorage(storedDictionary)
    } else {
      span.style.textDecoration = "none"
      span.style.opacity = "1"
      console.log(span.style)
      storedDictionary[randomNum]["strike"] = "no"
      updateStorage(storedDictionary)
    }
    
  })

  
  taskList.appendChild(li)
  taskInput.value = ""; // Clear input after adding
}

// 4. EVENT LISTENERS
addBtn.addEventListener("click", () => addTask(storedDictionary));

// 5. BONUS: GREETING LOGIC
function setGreeting() {
  const hour = new Date().getHours();
  const greetingEl = document.getElementById("greeting");
  // TASK: If hour < 12 "Good Morning", if < 18 "Good Afternoon", else "Good Evening"
  if (hour < 12){
    greetingEl.innerHTML = "Good Morning"
  } else if (hour<18){
    greetingEl.innerHTML = "Good Afternoon"
  } else {
    greetingEl.innerHTML = "Good Evening"
  }
  
}

// 6. API CHALLENGE: FETCH DAILY MOTIVATION
async function fetchQuote() {
  const url = "https://dummyjson.com/quotes/random"
  try {
    // TASK: Use fetch() to get a random quote from 'https://dummyjson.com/quotes/random'
    // TASK: Convert the response to JSON
    // TASK: Select the #quote-text and #quote-author elements and update their innerText

    const response = await fetch(url)
    const data = await response.json()
    const quoteText = data["quote"]
    const quoteAuthor = data["author"]

    document.getElementById("quote-text").innerHTML = quoteText
    document.getElementById("quote-author").innerHTML = quoteAuthor

  } catch (error) {
    console.error("Could not fetch quote", error);
    document.getElementById("quote-text").innerText =
      "Power through your day with focus!";
  }
}


setGreeting();
fetchQuote();
display_localstorage(storedDictionary);
