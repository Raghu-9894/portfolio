const loginForm = document.getElementById('loginForm');
const loginPanel = document.getElementById('loginPanel');
const dashboardPanel = document.getElementById('dashboardPanel');
const loginError = document.getElementById('loginError');
const settingsForm = document.getElementById('settingsForm');
const logoutBtn = document.getElementById('logoutBtn');
const adminToast = document.getElementById('adminToast');

// Setup Dynamic Form Fields
const projectsContainer = document.getElementById('projectsContainer');
const addProjectBtn = document.getElementById('addProjectBtn');

let currentProjects = [];
let resumeBase64 = null;
let avatarBase64 = null;

const defaultProjects = [
    {title:"CertVault", desc:"A secure E-Certificate Portal allowing admins to generate certificates and students to instantly verify and download them using a SQLite backend.", img:"CertVault.png", live:"https://app-4b2f1bd4-f47d-498f-a11c-aba20fa0d216.cleverapps.io/", gh:"https://github.com/Raghu9894/Cervault"},
    {title:"ShopNest", desc:"Full-featured e-commerce platform with product listings, cart system, secure checkout, and admin dashboard.", img:"assets/images/project-shopnest.png", live:"#", gh:"#"},
    {title:"WeatherLens", desc:"Beautiful weather forecast app with location-based data, 7-day forecasts, and dynamic weather animations.", img:"assets/images/project-weatherlens.png", live:"#", gh:"#"}
];

function renderProjects() {
    projectsContainer.innerHTML = '';
    currentProjects.forEach((proj, i) => {
        projectsContainer.innerHTML += `
            <div class="project-block" style="position: relative;">
                <button type="button" class="btn btn-outline" onclick="removeProject(${i})" style="position: absolute; top: 10px; right: 10px; padding: 4px 10px; border-color: red; color: red;">
                    <i class="fas fa-trash"></i>
                </button>
                <h4>Project ${i+1}</h4>
                <div class="form-group">
                    <input type="text" id="projTitle${i}" placeholder=" " value="${proj.title || ''}">
                    <label for="projTitle${i}">Project Title</label>
                    <div class="form-line"></div>
                </div><br>
                <div class="form-group">
                    <textarea id="projDesc${i}" rows="2" placeholder=" ">${proj.desc || ''}</textarea>
                    <label for="projDesc${i}">Project Description</label>
                    <div class="form-line"></div>
                </div><br>
                <div class="form-group">
                    <input type="file" id="projImgUpload${i}" accept="image/*" style="padding-top: 10px;" onchange="handleImageUpload(event, ${i})">
                    <label for="projImgUpload${i}">Upload Project Image</label>
                    <div class="form-line"></div>
                    ${proj.img ? `<img src="${proj.img}" style="max-width: 100px; max-height: 60px; margin-top: 10px; border-radius: 4px; border: 1px solid var(--glass-border);">` : ''}
                </div><br>
                <div class="form-row">
                    <div class="form-group">
                        <input type="url" id="projLive${i}" placeholder=" " value="${proj.live || ''}">
                        <label for="projLive${i}">Live URL</label>
                        <div class="form-line"></div>
                    </div>
                    <div class="form-group">
                        <input type="url" id="projGithub${i}" placeholder=" " value="${proj.gh || ''}">
                        <label for="projGithub${i}">GitHub URL</label>
                        <div class="form-line"></div>
                    </div>
                </div>
            </div>
        `;
    });
}

// Make removeProject globally available for inline onclick
window.removeProject = function(index) {
    saveCurrentInputs(); 
    currentProjects.splice(index, 1);
    renderProjects();
};

if (addProjectBtn) {
    addProjectBtn.addEventListener('click', () => {
        saveCurrentInputs();
        currentProjects.push({title:"", desc:"", img:"", live:"", gh:""});
        renderProjects();
    });
}

function saveCurrentInputs() {
    currentProjects.forEach((proj, i) => {
        const titleEl = document.getElementById(`projTitle${i}`);
        if(titleEl) {
            proj.title = titleEl.value;
            proj.desc = document.getElementById(`projDesc${i}`).value;
            proj.live = document.getElementById(`projLive${i}`).value;
            proj.gh = document.getElementById(`projGithub${i}`).value;
        }
    });
}

window.handleImageUpload = function(event, index) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 800;
            const MAX_HEIGHT = 800;
            let width = img.width;
            let height = img.height;
            
            if (width > height) {
                if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; }
            } else {
                if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; }
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
            
            saveCurrentInputs();
            currentProjects[index].img = compressedBase64;
            renderProjects();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
};

const resumeUpload = document.getElementById('settingResume');
const resumeStatus = document.getElementById('resumeStatus');
if (resumeUpload) {
    resumeUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        if (file.size > 1024 * 1024) { 
            alert("Error: Resume PDF is larger than 1MB. Please compress it to avoid exceeding local storage limits.");
            this.value = '';
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(evt) {
            resumeBase64 = evt.target.result;
            resumeStatus.textContent = "✓ New PDF loaded (Remember to Save)";
            resumeStatus.style.color = "var(--emerald)";
        };
        reader.readAsDataURL(file);
    });
}

// Avatar Upload
const avatarUpload = document.getElementById('settingAvatarUpload');
const avatarPreview = document.getElementById('avatarPreview');
const removeAvatarBtn = document.getElementById('removeAvatarBtn');

if (avatarUpload) {
    avatarUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(evt) {
            const img = new Image();
            img.onload = function() {
                const canvas = document.createElement('canvas');
                const MAX_WIDTH = 400;
                const MAX_HEIGHT = 400;
                let width = img.width;
                let height = img.height;
                
                if (width > height) {
                    if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; }
                } else {
                    if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; }
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                
                avatarBase64 = canvas.toDataURL('image/jpeg', 0.8);
                if (avatarPreview) {
                    avatarPreview.src = avatarBase64;
                    avatarPreview.style.display = 'block';
                }
                if (removeAvatarBtn) removeAvatarBtn.style.display = 'block';
            };
            img.src = evt.target.result;
        };
        reader.readAsDataURL(file);
    });
}

if (removeAvatarBtn) {
    removeAvatarBtn.addEventListener('click', () => {
        avatarBase64 = null;
        if (avatarPreview) {
            avatarPreview.src = '';
            avatarPreview.style.display = 'none';
        }
        if (avatarUpload) avatarUpload.value = '';
        removeAvatarBtn.style.display = 'none';
    });
}

// Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = document.getElementById('adminPassword').value;
    const savedPassword = localStorage.getItem('adminPass') || 'admin';
    
    if (password === savedPassword) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        showDashboard();
    } else {
        loginError.style.display = 'block';
        setTimeout(() => loginError.style.display = 'none', 3000);
    }
});

if (sessionStorage.getItem('adminLoggedIn') === 'true') {
    showDashboard();
}

logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('adminLoggedIn');
    window.location.reload();
});

function showDashboard() {
    loginPanel.style.display = 'none';
    dashboardPanel.style.display = 'block';
    loadSettings();
}

function loadSettings() {
    const data = JSON.parse(localStorage.getItem('portfolioData')) || {};
    
    document.getElementById('settingName').value = data.name || 'Raghupthi';
    document.getElementById('settingBio').value = data.bio || 'Passionate IT student crafting modern, responsive web experiences. I turn ideas into clean code and beautiful interfaces.';
    document.getElementById('settingAbout').value = data.about || 'I\'m Raghupthi, an IT student with a deep passion for web development. I love building modern, responsive websites and web applications that not only look great but also deliver seamless user experiences.\n\nMy journey in tech started with curiosity — taking apart how websites work — and evolved into a full-blown obsession with clean code, pixel-perfect design, and cutting-edge technologies. I believe every line of code tells a story.';
    
    if (data.resume && data.resume.startsWith('data:')) {
        resumeBase64 = data.resume;
        if(resumeStatus) resumeStatus.textContent = "✓ Custom Resume is currently active";
    } else {
        resumeBase64 = null;
    }
    
    if (data.avatar && data.avatar.startsWith('data:')) {
        avatarBase64 = data.avatar;
        const preview = document.getElementById('avatarPreview');
        const rmBtn = document.getElementById('removeAvatarBtn');
        if (preview) {
            preview.src = avatarBase64;
            preview.style.display = 'block';
        }
        if (rmBtn) rmBtn.style.display = 'block';
    } else {
        avatarBase64 = null;
        const preview = document.getElementById('avatarPreview');
        const rmBtn = document.getElementById('removeAvatarBtn');
        if (preview) preview.style.display = 'none';
        if (rmBtn) rmBtn.style.display = 'none';
    }
    
    document.getElementById('settingLocation').value = data.location || 'India';
    document.getElementById('settingEmail').value = data.email || 'raghupthi@email.com';
    document.getElementById('settingGithub').value = data.github || 'https://github.com/';
    document.getElementById('settingLinkedin').value = data.linkedin || 'https://linkedin.com/';
    document.getElementById('settingInstagram').value = data.instagram || 'https://instagram.com/';
    
    currentProjects = data.projects || defaultProjects;
    currentProjects = JSON.parse(JSON.stringify(currentProjects)); // Deep clone
    
    renderProjects();
}

settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newPass = document.getElementById('settingPassword').value;
    if (newPass.trim() !== '') {
        localStorage.setItem('adminPass', newPass);
        document.getElementById('settingPassword').value = '';
    }
    
    saveCurrentInputs(); 
    
    const data = {
        name: document.getElementById('settingName').value,
        bio: document.getElementById('settingBio').value,
        about: document.getElementById('settingAbout').value,
        resume: resumeBase64 || 'assets/resume.pdf',
        avatar: avatarBase64 || 'imd.jpg',
        location: document.getElementById('settingLocation').value,
        email: document.getElementById('settingEmail').value,
        github: document.getElementById('settingGithub').value,
        linkedin: document.getElementById('settingLinkedin').value,
        instagram: document.getElementById('settingInstagram').value,
        projects: currentProjects
    };
    
    try {
        localStorage.setItem('portfolioData', JSON.stringify(data));
        showToast('All settings saved successfully! 🎉');
    } catch (err) {
        alert("Save Failed! You may have exceeded your browser's local storage limit (approx 5MB). Try adding fewer projects or smaller files.");
        console.error(err);
    }
});

function showToast(message) {
    adminToast.textContent = message;
    adminToast.classList.add('show');
    setTimeout(() => adminToast.classList.remove('show'), 3000);
}
