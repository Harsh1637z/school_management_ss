document.addEventListener('DOMContentLoaded', function() {
    // --- MOCK DATA ---
    let students = [
        { id: 1, name: 'John Doe', class: '10A', parentContact: '123-456-7890' },
        { id: 2, name: 'Jane Smith', class: '11B', parentContact: '098-765-4321' },
        { id: 3, name: 'Peter Jones', class: '10A', parentContact: '111-222-3333' },
    ];

    let teachers = [
        { id: 1, name: 'Mr. Davis', subject: 'Math', contact: '555-1234' },
        { id: 2, name: 'Ms. Wilson', subject: 'Science', contact: '555-5678' },
    ];

    let classes = [
        { name: '10A', teacher: 'Mr. Davis' },
        { name: '11B', teacher: 'Ms. Wilson' },
        { name: '12C', teacher: 'Mr. Davis' },
    ];

    // --- DOM ELEMENTS ---
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const pages = document.querySelectorAll('.page');
    const mainHeader = document.querySelector('.header-title');
    const menuButton = document.getElementById('menu-button');
    const sidebar = document.getElementById('sidebar');
    const studentModal = document.getElementById('student-modal');
    const studentForm = document.getElementById('student-form');
    const addStudentBtn = document.getElementById('add-student-btn');
    const cancelStudentBtn = document.getElementById('cancel-student-btn');
    const teacherModal = document.getElementById('teacher-modal');
    const teacherForm = document.getElementById('teacher-form');
    const addTeacherBtn = document.getElementById('add-teacher-btn');
    const cancelTeacherBtn = document.getElementById('cancel-teacher-btn');
    const featureCards = document.querySelectorAll('.feature-card');

    // --- PAGE NAVIGATION ---
    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.toggle('hidden', page.id !== `${pageId}-page`);
        });
        const activeLink = document.querySelector(`.sidebar-link[data-page="${pageId}"]`);
        mainHeader.textContent = activeLink.textContent.trim();
    }

    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.dataset.page;
            // Don't do anything if a hidden link is clicked directly
            if (this.classList.contains('hidden')) return;

            sidebarLinks.forEach(l => l.classList.remove('active'));
            
            // Set the clicked link as active
            const visibleLink = document.querySelector(`.sidebar-link[data-page="${pageId}"]:not(.hidden)`);
            if (visibleLink) visibleLink.classList.add('active');

            showPage(pageId);
            if (window.innerWidth < 1024) {
                sidebar.classList.remove('open');
            }
        });
    });

    // --- FEATURE CARD NAVIGATION ---
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const targetPage = this.dataset.target;
            const targetLink = document.querySelector(`.sidebar-link[data-page="${targetPage}"]`);
            if (targetLink) {
                targetLink.click();
            } else {
                alert(`Feature "${targetPage}" is not available yet.`);
            }
        });
    });

    // --- MOBILE SIDEBAR TOGGLE ---
    menuButton.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // --- DATA RENDERING FUNCTIONS ---
    function renderStudents() {
        const tbody = document.getElementById('student-table-body');
        tbody.innerHTML = '';
        students.forEach(student => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.class}</td>
                <td>${student.parentContact}</td>
                <td class="action-buttons">
                    <button class="edit-btn edit-student" data-id="${student.id}"><i class="fas fa-edit"></i></button>
                    <button class="delete-btn delete-student" data-id="${student.id}"><i class="fas fa-trash"></i></button>
                </td>
            `;
            tbody.appendChild(tr);
        });
        updateDashboardStats();
    }

    function renderTeachers() {
        const tbody = document.getElementById('teacher-table-body');
        tbody.innerHTML = '';
        teachers.forEach(teacher => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${teacher.id}</td>
                <td>${teacher.name}</td>
                <td>${teacher.subject}</td>
                <td>${teacher.contact}</td>
                <td class="action-buttons">
                    <button class="edit-btn edit-teacher" data-id="${teacher.id}"><i class="fas fa-edit"></i></button>
                    <button class="delete-btn delete-teacher" data-id="${teacher.id}"><i class="fas fa-trash"></i></button>
                </td>
            `;
            tbody.appendChild(tr);
        });
        updateDashboardStats();
    }

    function renderClasses() {
        const classListContainer = document.getElementById('class-list');
        const studentClassSelect = document.getElementById('student-class');
        const attendanceClassSelect = document.getElementById('attendance-class-select');
        
        classListContainer.innerHTML = '';
        studentClassSelect.innerHTML = '';
        attendanceClassSelect.innerHTML = '<option value="">Select Class</option>';

        classes.forEach(cls => {
            const studentCount = students.filter(s => s.class === cls.name).length;
            const card = document.createElement('div');
            card.className = 'class-card';
            card.innerHTML = `<h4>${cls.name}</h4><p>Teacher: ${cls.teacher}</p><p>Students: ${studentCount}</p>`;
            classListContainer.appendChild(card);

            const option = `<option value="${cls.name}">${cls.name}</option>`;
            studentClassSelect.innerHTML += option;
            attendanceClassSelect.innerHTML += option;
        });
        updateDashboardStats();
    }

    function updateDashboardStats() {
        document.getElementById('total-students').textContent = students.length;
        document.getElementById('total-teachers').textContent = teachers.length;
        document.getElementById('total-classes').textContent = classes.length;
    }

    // --- STUDENT CRUD ---
    function openStudentModal(student = null) {
        studentForm.reset();
        if (student) {
            document.getElementById('modal-title').textContent = 'Edit Student';
            document.getElementById('student-id').value = student.id;
            document.getElementById('student-name').value = student.name;
            document.getElementById('student-class').value = student.class;
            document.getElementById('parent-contact').value = student.parentContact;
        } else {
            document.getElementById('modal-title').textContent = 'Add Student';
            document.getElementById('student-id').value = '';
        }
        studentModal.classList.remove('hidden');
    }

    studentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = document.getElementById('student-id').value;
        const newStudent = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById('student-name').value,
            class: document.getElementById('student-class').value,
            parentContact: document.getElementById('parent-contact').value,
        };
        
        if(id) {
            students = students.map(s => s.id === parseInt(id) ? newStudent : s);
        } else {
            students.push(newStudent);
        }
        
        renderStudents();
        renderClasses();
        studentModal.classList.add('hidden');
    });

    addStudentBtn.addEventListener('click', () => openStudentModal());
    cancelStudentBtn.addEventListener('click', () => studentModal.classList.add('hidden'));
    document.getElementById('student-table-body').addEventListener('click', function(e){
        const editBtn = e.target.closest('.edit-student');
        if (editBtn) {
            const student = students.find(s => s.id === parseInt(editBtn.dataset.id));
            openStudentModal(student);
        }
        const deleteBtn = e.target.closest('.delete-student');
        if (deleteBtn) {
            if(confirm('Are you sure?')){
                 students = students.filter(s => s.id !== parseInt(deleteBtn.dataset.id));
                 renderStudents();
                 renderClasses();
            }
        }
    });

    // --- TEACHER CRUD ---
     function openTeacherModal(teacher = null) {
        teacherForm.reset();
        if (teacher) {
            document.getElementById('teacher-modal-title').textContent = 'Edit Teacher';
            document.getElementById('teacher-id').value = teacher.id;
            document.getElementById('teacher-name').value = teacher.name;
            document.getElementById('teacher-subject').value = teacher.subject;
            document.getElementById('teacher-contact').value = teacher.contact;
        } else {
            document.getElementById('teacher-modal-title').textContent = 'Add Teacher';
            document.getElementById('teacher-id').value = '';
        }
        teacherModal.classList.remove('hidden');
    }

    teacherForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = document.getElementById('teacher-id').value;
        const newTeacher = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById('teacher-name').value,
            subject: document.getElementById('teacher-subject').value,
            contact: document.getElementById('teacher-contact').value,
        };
        
        if(id) {
            teachers = teachers.map(t => t.id === parseInt(id) ? newTeacher : t);
        } else {
            teachers.push(newTeacher);
        }
        
        renderTeachers();
        teacherModal.classList.add('hidden');
    });

    addTeacherBtn.addEventListener('click', () => openTeacherModal());
    cancelTeacherBtn.addEventListener('click', () => teacherModal.classList.add('hidden'));
    document.getElementById('teacher-table-body').addEventListener('click', function(e){
        const editBtn = e.target.closest('.edit-teacher');
        if (editBtn) {
            const teacher = teachers.find(t => t.id === parseInt(editBtn.dataset.id));
            openTeacherModal(teacher);
        }
        const deleteBtn = e.target.closest('.delete-teacher');
        if (deleteBtn) {
            if(confirm('Are you sure?')){
                 teachers = teachers.filter(t => t.id !== parseInt(deleteBtn.dataset.id));
                 renderTeachers();
            }
        }
    });

    // --- ATTENDANCE ---
    document.getElementById('fetch-students-btn').addEventListener('click', function() {
        const selectedClass = document.getElementById('attendance-class-select').value;
        const container = document.getElementById('attendance-student-list');
        if (!selectedClass) { alert('Please select a class.'); return; }
        
        const studentsInClass = students.filter(s => s.class === selectedClass);
        container.innerHTML = '';
        if (studentsInClass.length === 0) {
            container.innerHTML = '<p>No students found in this class.</p>';
            return;
        }
        
        studentsInClass.forEach(student => {
            const row = document.createElement('div');
            row.className = 'attendance-row';
            row.innerHTML = `
                <span>${student.name}</span>
                <div class="attendance-actions">
                    <label><input type="radio" name="attendance-${student.id}" value="present" checked> Present</label>
                    <label><input type="radio" name="attendance-${student.id}" value="absent"> Absent</label>
                </div>
            `;
            container.appendChild(row);
        });
        const submitBtn = document.createElement('button');
        submitBtn.textContent = 'Submit Attendance';
        submitBtn.className = 'btn btn-primary';
        submitBtn.style.marginTop = '16px';
        container.appendChild(submitBtn);
    });

    // --- INITIALIZATION ---
    function initialize() {
        renderStudents();
        renderTeachers();
        renderClasses();
    }

    initialize();
});

