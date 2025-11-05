// Firebase Config
var firebaseConfig = {
  apiKey: "AIzaSyBhQuI_1FvNxzskIK5OpygXCpuKf4kJMeE",
  authDomain: "todo-application-3d01e.firebaseapp.com",
  databaseURL: "https://todo-application-3d01e-default-rtdb.firebaseio.com",
  projectId: "todo-application-3d01e",
  storageBucket: "todo-application-3d01e.firebasestorage.app",
  messagingSenderId: "1031893731715",
  appId: "1:1031893731715:web:7aafd1478f3c7e26790eb6"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
var db = firebase.database();





function addTask() {
    var input = document.getElementById('input');
    var taskText = input.value.trim();

    if (taskText !== "") {
        var newTaskRef = db.ref('todos').push();
        newTaskRef.set({
            text: taskText
        });
        input.value = "";
    } else {
        alert("Please enter a task!");
    }
}


// ➤ Fetch and Display Tasks in Real-Time
db.ref('todos').on('child_added', function(snapshot) {
    var taskId = snapshot.key;
    var taskData = snapshot.val();

    displayTask(taskId, taskData.text);
});


// ➤ Function to Display Todo in UI
function displayTask(taskId, taskText) {
    var todoList = document.getElementById('todoList');

    var li = document.createElement('li');
    li.setAttribute("id", taskId);
    li.textContent = taskText + " ";

    var deleteButton = document.createElement('button');
    deleteButton.textContent = "Delete";

    // ✅ Confirm Alert Before Deleting
    deleteButton.onclick = function () {
        var confirmDelete = confirm("Are you sure you want to delete this task?");
        if (confirmDelete) {
            deleteTask(taskId);
        }
    };

    li.appendChild(deleteButton);
    todoList.appendChild(li);
}

function deleteTask(taskId) {
    db.ref('todos/' + taskId).remove();
    var taskElement = document.getElementById(taskId);
    taskElement.remove();
}



