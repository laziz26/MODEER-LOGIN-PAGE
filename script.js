// Elementlarni tanlab olamiz
const mainContainer = document.getElementById('mainContainer');
const toRegisterBtn = document.getElementById('toRegisterBtn');
const toLoginBtn = document.getElementById('toLoginBtn');

const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

const loginInfo = document.querySelector('.login-info');
const registerInfo = document.querySelector('.register-info');

// "Shaxsiy profilim yo'q" tugmasi bosilganda (Ro'yxatdan o'tish oynasiga o'tish)
toRegisterBtn.addEventListener('click', () => {
    mainContainer.classList.add('active-register');
    
    // Matnlarni va formalarni almashtirish
    loginInfo.classList.add('hidden');
    registerInfo.classList.remove('hidden');
    
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
});

// "Shaxsiy profilim bor" tugmasi bosilganda (Kirish oynasiga qaytish)
toLoginBtn.addEventListener('click', () => {
    mainContainer.classList.remove('active-register');
    
    // Matnlarni va formalarni eski holiga qaytarish
    registerInfo.classList.add('hidden');
    loginInfo.classList.remove('hidden');
    
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
});


const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
const loader = document.getElementById('loader');

// Oynalarni almashtirish
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// Formalar yuborilganda real loadingni ishga tushirish
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Sahifa yangilanib ketishini to'xtatadi
        
        // Loadingni ko'rsatish
        loader.classList.add('show');
        
        // 1.5 soniyadan keyin loadingni o'chirish va simulyatsiya qilish
        setTimeout(() => {
            loader.classList.remove('show');
            alert("Muvaffaqiyatli bajarildi! 🎉");
            form.reset(); // Formani tozalash
        }, 1500); 
    });
});