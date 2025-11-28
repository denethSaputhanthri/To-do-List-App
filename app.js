 let tasks = [];
        let taskIdCounter = 1;

        function saveTasks() {
            localStorage.setItem('todoTasks', JSON.stringify(tasks));
            localStorage.setItem('taskIdCounter', taskIdCounter);
        }

        function loadTasks() {
            const savedTasks = localStorage.getItem('todoTasks');
            const savedCounter = localStorage.getItem('taskIdCounter');
            
            if (savedTasks) {
                tasks = JSON.parse(savedTasks);
            }
            
            if (savedCounter) {
                taskIdCounter = parseInt(savedCounter);
            }
            
            tasks.forEach(task => {
                addTaskToList(task);
            });
            
            updateProgress();
            loadCompletedTasks();
        }

        function openModal() {
            document.getElementById('taskModal').classList.add('active');
            document.getElementById('eventName').value = '';
            document.getElementById('eventDate').value = '';
            document.getElementById('eventDescription').value = '';
        }

        function closeModal() {
            document.getElementById('taskModal').classList.remove('active');
        }

        function saveTask() {
            const eventName = document.getElementById('eventName').value.trim();
            const eventDate = document.getElementById('eventDate').value;
            const eventDescription = document.getElementById('eventDescription').value.trim();

            if (eventName === '' || eventDate === '' || eventDescription === '') {
                alert('');
                return;
            }

            const task = {
                id: taskIdCounter++,
                eventName: eventName,
                date: eventDate,
                description: eventDescription,
                completed: false
            };

            tasks.push(task);
            addTaskToList(task);
            saveTasks();
            closeModal();
            updateProgress();
        }

        function addTaskToList(task) {
            const todoList = document.getElementById('todoList');
            const todoItem = document.createElement('div');
            todoItem.className = 'todo-item';
            todoItem.dataset.taskId = task.id;
            
            const isChecked = task.completed ? 'checked' : '';
            const isCompleted = task.completed ? 'completed' : '';
            
            todoItem.innerHTML = `
                <div class="todo-left">
                    <div class="checkbox ${isChecked}" onclick="toggleTask(${task.id})"></div>
                    <span class="todo-text ${isCompleted}">${task.eventName}</span>
                </div>
                <div class="menu-btn" onclick="deleteTask(${task.id})">⋮</div>
            `;
            
            todoList.appendChild(todoItem);
        }

        function toggleTask(taskId) {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = !task.completed;
                
                const todoItem = document.querySelector(`[data-task-id="${taskId}"]`);
                const checkbox = todoItem.querySelector('.checkbox');
                const text = todoItem.querySelector('.todo-text');
                
                checkbox.classList.toggle('checked');
                text.classList.toggle('completed');
                
                saveTasks();
                updateProgress();
            }
        }

        function deleteTask(taskId) {
            if (confirm('Do you want Delete ?')) {
                tasks = tasks.filter(t => t.id !== taskId);
                const todoItem = document.querySelector(`[data-task-id="${taskId}"]`);
                todoItem.remove();
                saveTasks();
                updateProgress();
                loadCompletedTasks();
            }
        }

        function updateProgress() {
            const completed = tasks.filter(t => t.completed).length;
            const total = tasks.length;
            document.getElementById('progress').textContent = `${completed}/${total}`;
        }

        function loadCompletedTasks() {
            const completedTasks = tasks.filter(t => t.completed);
            const tbody = document.getElementById('completedTableBody');
            
            if (completedTasks.length === 0) {
                tbody.innerHTML = '<tr><td colspan="4" class="no-data"></td></tr>';
                return;
            }

            tbody.innerHTML = '';
            completedTasks.forEach(task => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${task.eventName}</td>
                    <td>${formatDate(task.date)}</td>
                    <td>${task.description}</td>
                    <td><span class="status-badge status-completed">✓ Completed</span></td>
                `;
                tbody.appendChild(row);
            });
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-GB');
        }

        const today = new Date();
        const formattedDate = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${today.getFullYear()}`;
        document.getElementById('date').textContent = formattedDate;

        window.onclick = function(event) {
            const modal = document.getElementById('taskModal');
            if (event.target === modal) {
                closeModal();
            }
        }
        window.onload = function() {
            loadTasks();
        }