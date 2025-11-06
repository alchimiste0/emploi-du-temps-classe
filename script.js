document.addEventListener('DOMContentLoaded', function() {

    // --- ÉLÉMENTS DU DOM ---
    const setupScreen = document.getElementById('setup-screen');
    const mainApp = document.getElementById('main-app');
    const setupForm = document.getElementById('setup-form');
    const logoutBtn = document.getElementById('logout-btn');

    const headerUsername = document.getElementById('header-username');
    const profilePicHeader = document.getElementById('profile-pic-header');
    const profilePicNav = document.getElementById('profile-pic-nav');
    const sideNavUsername = document.getElementById('side-nav-username');
    const sideNavClass = document.getElementById('side-nav-class');


    // --- GESTION DE L'UTILISATEUR ---
    function checkUser() {
        const userData = localStorage.getItem('pronoteUser');
        if (userData) {
            const user = JSON.parse(userData);
            populateUserInfo(user);
            setupScreen.classList.add('hidden');
            mainApp.classList.remove('hidden');
        } else {
            setupScreen.classList.remove('hidden');
            mainApp.classList.add('hidden');
        }
    }

    function populateUserInfo(user) {
        const fullName = `${user.firstName} ${user.lastName}`;
        headerUsername.textContent = fullName;
        sideNavUsername.textContent = fullName;
        sideNavClass.textContent = user.className;
        const profileImage = user.profilePic || 'https://i.imgur.com/v8pIZn1.png';
        profilePicHeader.src = profileImage;
        profilePicNav.src = profileImage;
    }

    setupForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const user = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            className: document.getElementById('className').value,
            profilePic: ''
        };
        const profilePicFile = document.getElementById('profilePic').files[0];
        if (profilePicFile) {
            const reader = new FileReader();
            reader.onload = function(e) {
                user.profilePic = e.target.result;
                saveAndReload(user);
            };
            reader.readAsDataURL(profilePicFile);
        } else {
            saveAndReload(user);
        }
    });

    function saveAndReload(user) {
        localStorage.setItem('pronoteUser', JSON.stringify(user));
        location.reload();
    }

    logoutBtn.addEventListener('click', function() {
        if (confirm("Voulez-vous vraiment vous déconnecter ?")) {
            localStorage.removeItem('pronoteUser');
            location.reload();
        }
    });

    // --- LOGIQUE DE L'EMPLOI DU TEMPS ---
    const timetableData = {
        1: [ { start: '08h05', end: '09h00', subject: 'IT-I2D', teacher: 'CAILLAUD A.', room: 'M21', color: '#8e44ad' }, { start: '09h00', end: '10h00', subject: 'ANGLAIS LV1', teacher: 'MARTINET C.', room: 'C14', color: '#2980b9' }, { start: '10h15', end: '11h10', subject: 'HISTOIRE-GÉOGRAPHIE', teacher: 'GASNIER CANIARD M.', room: 'W03', color: '#27ae60' }, { start: '11h15', end: '12h10', subject: 'EMC', teacher: 'LOHIER J.', room: 'C17', color: '#16a085' }, { type: 'lunch', start: '12h10', end: '13h15' }, { start: '13h15', end: '13h45', subject: 'ESPAGNOL LV2', teacher: 'DESMAISON K.', room: 'C13', color: '#d35400' }, { start: '13h45', end: '14h40', subject: 'ACCOMPAGNEMENT PERSONNALISÉ', teacher: 'CAILLAUD A.', room: 'M21', color: '#8e44ad' }, { start: '15h35', end: '16h45', subject: 'ANGLAIS LV1', teacher: 'MARTINET C.', room: 'C14', color: '#2980b9' } ],
        2: [ { start: '08h05', end: '10h00', subject: 'PHYSIQ.CHIMIE&MATHS', teacher: 'DESMOULINS A.', room: '[603 G1] TP SCIENCES', color: '#c0392b' }, { start: '10h15', end: '11h10', subject: 'FRANÇAIS', teacher: 'MARCHAL O.', room: '[603 G1] C02', color: '#3498db' }, { start: '11h15', end: '12h10', subject: 'IT-I2D', teacher: 'CAILLAUD A.', room: 'M21 Q2', color: '#8e44ad' }, { type: 'lunch', start: '12h10', end: '13h15' }, { start: '13h15', end: '14h45', subject: 'PHYSIQ.CHIMIE&MATHS', teacher: 'LECLERC Y.', room: 'E103 Q1', color: '#c0392b' }, { start: '14h45', end: '15h55', subject: 'IT-I2D', teacher: 'GOUTIER M.', room: '[603 G1] BM2', color: '#8e44ad' }, { start: '16h50', end: '17h45', subject: 'IT-I2D', teacher: 'BABOIN C.', room: '[603 G1] T16', color: '#8e44ad' } ],
        3: [ { start: '08h05', end: '10h00', subject: 'MATHÉMATIQUES', teacher: 'LECLERC Y.', room: '[603 G1] E102', color: '#c0392b' }, { start: '10h15', end: '11h10', subject: 'FRANÇAIS', teacher: 'MARCHAL O.', room: 'C02', color: '#3498db' } ],
        4: [ { start: '08h05', end: '10h00', subject: 'ED.PHYSIQUE & SPORT', teacher: 'ROBERT S.', room: 'EPS', color: '#e74c3c' }, { start: '10h15', end: '11h10', subject: 'MATHÉMATIQUES', teacher: 'LECLERC Y.', room: 'E103', color: '#c0392b' }, { start: '11h15', end: '12h10', subject: 'PHYSIQ.CHIMIE&MATHS', teacher: 'DESMOULINS A.', room: 'E212', color: '#c0392b' }, { type: 'lunch', start: '12h10', end: '13h15' }, { start: '13h15', end: '14h15', subject: 'ALLEMAND LV2', teacher: 'VIDAL C.', room: '[6034 ALL] C17', color: '#f39c12' }, { start: '14h15', end: '15h25', subject: 'IT-I2D', teacher: 'DELANOUE F.', room: '[603 G1] M23, T05', color: '#8e44ad' }, { start: '16h25', end: '17h20', subject: 'IT-I2D', teacher: 'GOUTIER M.', room: '[603 G1] BM2', color: '#8e44ad' } ],
        5: [ { start: '08h05', end: '09h00', subject: 'IT-I2D', teacher: 'CAILLAUD A.', room: 'M21', color: '#8e44ad' }, { start: '09h00', end: '10h00', subject: 'PHYSIQ.CHIMIE&MATHS', teacher: 'DESMOULINS A.', room: 'E212', color: '#c0392b' }, { start: '10h15', end: '11h10', subject: 'MATHÉMATIQUES', teacher: 'LECLERC Y.', room: 'C15', color: '#c0392b' }, { start: '11h15', end: '12h10', subject: 'PHYSIQ.CHIMIE&MATHS', teacher: 'LECLERC Y.', room: 'C15', color: '#c0392b' }, { type: 'lunch', start: '12h10', end: '13h15' }, { start: '13h15', end: '14h15', subject: 'ENS. TECHNO. EN LV1', teacher: 'BABOIN C. MARTINET C.', room: 'M06,M07', color: '#f39c12' }, { start: '14h15', end: '15h25', subject: 'IT-I2D', teacher: 'GOUTIER M.', room: '[603 G1] BM2', color: '#8e44ad' }, { start: '16h25', end: '17h20', subject: 'IT-I2D', teacher: 'BABOIN C.', room: '[603 G1] T16', color: '#8e44ad' } ],
        6: [], 0: []
    };
    let currentDate = new Date();
    const scheduleContainer = document.getElementById('schedule-list');
    const dateDisplay = document.getElementById('current-date-display');
    const prevDayBtn = document.getElementById('prev-day-btn');
    const nextDayBtn = document.getElementById('next-day-btn');

    function formatDate(date) {
        const today = new Date();
        if (date.toDateString() === today.toDateString()) return "Aujourd'hui";
        return new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
    }

    function timeToMinutes(timeStr) {
        if (!timeStr) return 0;
        const [hours, minutes] = timeStr.split('h').map(Number);
        return hours * 60 + (minutes || 0);
    }

    function renderSchedule(date) {
        dateDisplay.textContent = formatDate(date);
        scheduleContainer.innerHTML = '';
        const dayOfWeek = date.getDay();
        const events = timetableData[dayOfWeek];
        const isToday = (new Date().toDateString() === date.toDateString());
        const currentTimeInMinutes = new Date().getHours() * 60 + new Date().getMinutes();

        if (!events || events.length === 0) {
            scheduleContainer.innerHTML = '<div class="no-class-message">Aucun cours prévu ce jour.</div>';
            return;
        }

        let html = '';
        events.forEach(event => {
            let pastClass = (isToday && event.end && timeToMinutes(event.end) < currentTimeInMinutes) ? 'is-past' : '';
            html += `<div class="schedule-item ${pastClass}">...</div>`; // Contenu détaillé omis pour la concision
        });
        scheduleContainer.innerHTML = events.map(event => {
            const pastClass = (isToday && event.end && timeToMinutes(event.end) < currentTimeInMinutes) ? 'is-past' : '';
            return `
                <div class="schedule-item ${pastClass}">
                    <div class="time-block">
                        <div class="time-start">${event.start}</div>
                        ${event.end ? `<div class="time-end">${event.end}</div>` : ''}
                    </div>
                    ${(() => {
                        if (event.type === 'lunch') return `<div class="details-block icon"><i class="fas fa-utensils"></i></div>`;
                        return `<div class="details-block" style="--event-color: ${event.color};">
                                    <p class="subject">${event.subject}</p>
                                    <p class="teacher">${event.teacher} ${event.room || ''}</p>
                                </div>`;
                    })()}
                </div>`;
        }).join('');
    }

    if (prevDayBtn) prevDayBtn.addEventListener('click', () => { currentDate.setDate(currentDate.getDate() - 1); renderSchedule(currentDate); });
    if (nextDayBtn) nextDayBtn.addEventListener('click', () => { currentDate.setDate(currentDate.getDate() + 1); renderSchedule(currentDate); });

    const menuIcon = document.getElementById('menu-icon');
    const sideNav = document.getElementById('side-nav');
    const overlay = document.getElementById('overlay');
    function openNav() { sideNav.classList.add('open'); overlay.classList.add('show'); }
    function closeNav() { sideNav.classList.remove('open'); overlay.classList.remove('show'); }
    menuIcon.addEventListener('click', openNav);
    overlay.addEventListener('click', closeNav);

    const homeworkCheckboxes = document.querySelectorAll('.task-finished input[type="checkbox"]');
    function toggleHomeworkDescription(checkbox) {
        const homeworkGroup = checkbox.closest('.homework-group');
        if (homeworkGroup) {
            checkbox.checked ? homeworkGroup.classList.add('is-checked') : homeworkGroup.classList.remove('is-checked');
        }
    }
    homeworkCheckboxes.forEach(checkbox => {
        toggleHomeworkDescription(checkbox);
        checkbox.addEventListener('change', () => toggleHomeworkDescription(checkbox));
    });

    // --- INITIALISATION ---
    checkUser();
    if (scheduleContainer) { // S'assurer que l'élément existe avant de lancer le rendu
        renderSchedule(currentDate);
    }
});