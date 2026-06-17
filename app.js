 function addTask() {
      let input = document.getElementById("taskInput");
      let task = input.value.trim();

      if(task === ""){
        alert("Please enter a task!");
        return;
      }

      let li = document.createElement("li");

      li.innerHTML = `
        <span class="task">⬜ ${task}</span>
        <button class="delete">Delete</button>
      `;

      let taskSpan = li.querySelector(".task");

      // Tick green on click
      taskSpan.addEventListener("click", function(){
        this.classList.toggle("done");

        if(this.classList.contains("done")){
          this.innerHTML = "✅ " + task;
        } else {
          this.innerHTML = "⬜ " + task;
        }
      });

      // Delete task
      li.querySelector(".delete").addEventListener("click", function(){
        li.remove();
      });

      document.getElementById("taskList").appendChild(li);

      input.value = "";
    }