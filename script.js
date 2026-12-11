const btn = document.getElementById('theme-btn');
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light');
}
btn.addEventListener('click', function (){
    document.body.classList.toggle('light');
    if (document.body.classList.contains('light')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }
});