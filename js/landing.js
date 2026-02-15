document.addEventListener('DOMContentLoaded', function(){
    const footerYear = document.getElementById('copy-year');

    currentYear = new Date().getFullYear();

    footerYear.innerHTML = currentYear
});