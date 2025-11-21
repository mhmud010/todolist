const taskInput = document.getElementById('task');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const numtasks = document.getElementById('numtasks');
const numcompleted = document.getElementById('numcompleted');
const numpending = document.getElementById('numpending');
const darkModeButton = document.getElementById('dark-mod');
const ico = document.getElementById('ico');
const langButton = document.getElementById('lang');

let currentLang = localStorage.getItem('lang') || 'en';

const translations = {
    en: {
        title: '<i class="fa-solid fa-list-check"></i> To Do List <span>Pro</span>',
        desc: 'Keep your goals clear and your progress steady',
        tasks: 'Tasks',
        completed: 'Completed',
        pending: 'Pending',
        placeholder: 'Add your new task',
        successTitle: 'Task Added!',
        errorTitle: 'Error!',
        errorText: 'Please enter a task first.',
        deleteTitle: 'Deleted!',
        deleteText: 'Task has been removed.'
    },
    ar: {
        title: '<i class="fa-solid fa-list-check"></i> قائمة المهام <span>Pro</span>',
        desc: 'حافظ على أهدافك واضحة وتقدمك مستمر',
        tasks: 'المهام',
        completed: 'المكتملة',
        pending: 'قيد الانتظار',
        placeholder: 'أضف مهمة جديدة',
        successTitle: 'تمت الإضافة!',
        errorTitle: 'خطأ!',
        errorText: 'الرجاء كتابة مهمة قبل الإضافة.',
        deleteTitle: 'تم الحذف!',
        deleteText: 'تم حذف المهمة بنجاح.'
    }
};

function updateCounts() {
    const list = taskList.querySelector('ul');
    if (!list) return;
    let total = list.getElementsByTagName('li').length;
    let completed = list.querySelectorAll('.completed').length;
    numtasks.textContent = total;
    numcompleted.textContent = completed;
    numpending.textContent = total - completed;
}

function saveTasks() {
    const tasks = [];
    const list = taskList.querySelector('ul');
    if (list) {
        list.querySelectorAll('li').forEach(li => {
            tasks.push({
                text: li.querySelector('span').textContent,
                completed: li.classList.contains('completed')
            });
        });
    }
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    
    document.querySelector('.txt h1').innerHTML = translations[lang].title;
    document.querySelector('.txt p').textContent = translations[lang].desc;
    
    const items = document.querySelectorAll('.items h3');
    items[0].textContent = translations[lang].tasks;
    items[1].textContent = translations[lang].completed;
    items[2].textContent = translations[lang].pending;
    
    taskInput.placeholder = translations[lang].placeholder;
    
    if (lang === 'ar') {
        document.body.style.direction = 'rtl';
    } else {
        document.body.style.direction = 'ltr';
    }
}

function createTask(text, isCompleted = false) {
    let ul = taskList.querySelector('ul');
    if (!ul) {
        ul = document.createElement('ul');
        taskList.appendChild(ul);
    }

    let li = document.createElement('li');
    if (isCompleted) li.classList.add('completed');
    
    let span = document.createElement('span');
    span.textContent = text;

    let actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    let checkIcon = document.createElement('i');
    checkIcon.className = 'fa-solid fa-check';
    
    let deleteIcon = document.createElement('i');
    deleteIcon.className = 'fa-solid fa-trash';

    deleteIcon.addEventListener('click', function() {
        li.remove();
        updateCounts();
        saveTasks();
    });

    checkIcon.addEventListener('click', function() {
        li.classList.toggle('completed');
        updateCounts();
        saveTasks();
    });
    
    actionsDiv.appendChild(checkIcon);
    actionsDiv.appendChild(deleteIcon);

    li.appendChild(span);
    li.appendChild(actionsDiv);

    ul.appendChild(li);
}

addButton.addEventListener('click', function() {
    let taskValue = taskInput.value.trim();
    if (taskValue !== "") {
        createTask(taskValue);
        updateCounts();
        saveTasks();
        taskInput.value = "";
        
        Swal.fire({
            icon: 'success',
            title: translations[currentLang].successTitle,
            toast: true,
            position: currentLang === 'ar' ? 'top-start' : 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
        });
    } else {
        Swal.fire({
            icon: 'error',
            title: translations[currentLang].errorTitle,
            text: translations[currentLang].errorText,
            toast: true,
            position: currentLang === 'ar' ? 'top-start' : 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
        });
    }
});

darkModeButton.addEventListener('click', function(e) {
    e.preventDefault();
    document.body.classList.toggle('dark');
    let isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    ico.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
});

langButton.addEventListener('click', function(e) {
    e.preventDefault();
    let newLang = currentLang === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
});

window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        ico.className = 'fa-solid fa-sun';
    }

    setLanguage(currentLang);

    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    savedTasks.forEach(t => createTask(t.text, t.completed));
    updateCounts();
});

AOS.init();