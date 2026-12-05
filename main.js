const elForm = document.querySelector(".form")
const elInput = document.querySelector(".input")
const elList = document.querySelector(".list")

const todos = JSON.parse(localStorage.getItem("todos")) || []

elForm.addEventListener("submit", function (event) {
  event.preventDefault()

  const inputValue = elInput.value

  const task = {
    id: Date.now(),
    title: inputValue,
    isCompleted: false,
  }

  todos.push(task)

  localStorage.setItem("todos", JSON.stringify(todos))
  elList.innerHTML = null;
  renderTodos(todos)
  elInput.value = null
})
//render todos
function renderTodos(arr) {
  arr.forEach(item => {
    const newBox = document.createElement("div")
    const newleft = document.createElement("div")
    const newRight = document.createElement("div")
    const newCheckbox = document.createElement("input")
    const newTitle = document.createElement("h4")
    const newBtn = document.createElement("button")
    const editBtn = document.createElement("button")

    newBox.setAttribute("class", "box")
    newleft.setAttribute("class", "left-box")
    newRight.setAttribute("class", "right-box")
    newCheckbox.setAttribute("class", "checkbox")
    newBtn.setAttribute("class", "delete-btn")
    editBtn.setAttribute("class", "edit-btn")

    newCheckbox.dataset.checkboxInput = item.id
    editBtn.dataset.editBtn = item.id
    newBtn.dataset.deleteBtn = item.id

    newCheckbox.checked = item.isCompleted
    newCheckbox.type = "checkbox"

    if (item.isCompleted) {
      editBtn.disabled = true
      editBtn.style.opacity = "70%"
    }
    
    if (item.isCompleted) {
      newBox.classList.add("disabled")
      newBtn.disabled = true
      newBtn.style.opacity = "70%"
    }

    newTitle.textContent = item.title
    editBtn.textContent = "Edit"
    newBtn.textContent = "Delete"


    newleft.appendChild(newCheckbox)
    newleft.appendChild(newTitle)
    newRight.appendChild(editBtn)
    newRight.appendChild(newBtn)
    newBox.appendChild(newleft)
    newBox.appendChild(newRight)
    elList.appendChild(newBox)
  });
}
renderTodos(todos)

//checkbox

elList.addEventListener("click", function (event) {
  if (event.target.matches(".checkbox")) {
    const foundDataset = event.target.dataset.checkboxInput
    const foundTodo = todos.find((element) => element.id == foundDataset)

    foundTodo.isCompleted = !foundTodo.isCompleted
    localStorage.setItem("todos", JSON.stringify(todos))
    elList.innerHTML = null
    renderTodos(todos)
  }
})

// delete

elList.addEventListener("click", function (event) {
  if (event.target.matches(".delete-btn")) {
    const foundDataset = event.target.dataset.deleteBtn

    const foundTodos = todos.findIndex(
      (item) => item.id == foundDataset
    )
    if (foundTodos !== -1) {
      todos.splice(foundTodos, 1)
      localStorage.setItem("todos", JSON.stringify(todos))
      elList.innerHTML = null
      renderTodos(todos)
    }
  }
})

//edit 
elList.addEventListener("click", function (edit) {

  if (edit.target.matches(".edit-btn")) {
    const foundDataset2 = edit.target.dataset.editBtn

    
    const foundTodo2 = todos.find(
      (item) => item.id == foundDataset2
    )
    const newTitle = prompt("Enter new title")

    if (newTitle !== null && newTitle.trim() !== "") {
      foundTodo2.title = newTitle.trim()
       localStorage.setItem("todos", JSON.stringify(todos))
       elList.innerHTML = null
      renderTodos(todos)
    }
  }
})


