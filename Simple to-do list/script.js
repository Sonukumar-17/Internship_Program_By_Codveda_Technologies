function updateStats() {
  const total = document.querySelectorAll('#taskList li').length;
  const done = document.querySelectorAll('#taskList li.done').length;
  const remaining = total - done;

  document.querySelector('.total').textContent = "Total: " + total;
  document.querySelector('.done').textContent = "Done: " + done;
  document.querySelector('.remaining').textContent = "Remaining: " + remaining;
}

function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement('li');
  li.textContent = taskText;

  // Toggle done/undone
  li.addEventListener('click', function() {
    li.classList.toggle('done');
    updateStats();
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = "Delete";
  delBtn.className = "delete-btn";
  delBtn.onclick = function() {
    li.remove();
    updateStats();
  };

  li.appendChild(delBtn);
  document.getElementById('taskList').appendChild(li);
  input.value = "";

  updateStats();
}