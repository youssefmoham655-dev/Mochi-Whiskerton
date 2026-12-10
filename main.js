const bars = document.querySelectorAll('.bar-fill');
const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
    if(e.isIntersecting){
        e.target.style.width = e.target.dataset.w + '%';
        io.unobserve(e.target);
    }
    });
}, {threshold:0.3});
bars.forEach(b=>io.observe(b));

function toggleMeowSong() {
const audio = document.getElementById('meow');
const btn = document.getElementById('playbutton');
if (audio.paused) {
    audio.play();
    btn.textContent = 'Pause';
} else {
    audio.pause();
    btn.textContent = 'Play';
}
}

document.getElementById('meow').addEventListener('ended', () => {
document.getElementById('playbutton').textContent = 'Play';
});