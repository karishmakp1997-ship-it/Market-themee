const weekBtn = document.getElementById('weekBtn');
const monthBtn = document.getElementById('monthBtn');
const slider = document.getElementById('slider');
const weekContent = document.getElementById('weekContent');
const monthContent = document.getElementById('monthContent');

weekBtn.onclick = function () {
    weekBtn.classList.add('active');
    monthBtn.classList.remove('active');
    slider.style.left = "0";
    weekContent.style.display = "flex";
    monthContent.style.display = "none";
}
monthBtn.onclick = function () {
    monthBtn.classList.add('active');
    weekBtn.classList.remove('active');
    slider.style.left = "50%";
    weekContent.style.display = "none";
    monthContent.style.display = "flex";
}
