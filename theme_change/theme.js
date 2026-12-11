//window.matchMedia('(prefers-color-scheme: dark)') ==>OS display mode dark or light batyaga
function applyTheme(theme) {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(theme);
}
function systemTheme(){
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function setInitialTheme() {
    const savedTheme = localStorage.getItem('theme');
    applyTheme(savedTheme || systemTheme());
}
setInitialTheme();
window
.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (){
    if (!localStorage.getItem('theme')) {
        applyTheme(systemTheme());
    }});
//button
document.querySelector("button").addEventListener("click", function() {
    const currentTheme = document.body.classList.contains('dark') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
});
