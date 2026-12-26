/* Edit this file */

const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = player.querySelector('.progress');
const progressBar = player.querySelector('.progress__filled');
const toggle = player.querySelector('.toggle');
const skipButtons = player.querySelectorAll('[data-skip]');
const ranges = player.querySelectorAll('.player__slider');

// Play or pause video
function togglePlay() {
    if (video.paused) {
        video.play().catch(error => {
            console.error("Video playback failed:", error);
        });
    } else {
        video.pause();
    }
}

// Update play/pause button
function updateButton() {
    toggle.textContent = video.paused ? '►' : '❚ ❚';
}

// Control volume and playback speed
function handleRangeUpdate() {
    video[this.name] = Number(this.value);
}

// Skip forward or backward
function skip() {
    const skipTime = Number(this.dataset.skip);

    if (!Number.isFinite(video.duration)) return;

    video.currentTime = Math.max(
        0,
        Math.min(video.duration, video.currentTime + skipTime)
    );
}

// Update progress bar
function handleProgress() {
    if (!Number.isFinite(video.duration) || video.duration <= 0) {
        progressBar.style.flexBasis = '0%';
        return;
    }

    const percent = (video.currentTime / video.duration) * 100;

    progressBar.style.flexBasis = `${percent}%`;
}

// Seek video using progress bar
function scrub(event) {
    if (!Number.isFinite(video.duration) || video.duration <= 0) {
        return;
    }

    const rect = progress.getBoundingClientRect();
    const position = Math.max(
        0,
        Math.min(1, (event.clientX - rect.left) / rect.width)
    );

    video.currentTime = position * video.duration;
}

// Event listeners
video.addEventListener('click', togglePlay);
toggle.addEventListener('click', togglePlay);

video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('ended', updateButton);

video.addEventListener('timeupdate', handleProgress);
video.addEventListener('loadedmetadata', handleProgress);

ranges.forEach(range => {
    range.addEventListener('input', handleRangeUpdate);
    range.addEventListener('change', handleRangeUpdate);
});

skipButtons.forEach(button => {
    button.addEventListener('click', skip);
});

// Progress bar interaction
let mouseDown = false;

progress.addEventListener('click', scrub);

progress.addEventListener('mousedown', () => {
    mouseDown = true;
});

progress.addEventListener('mouseup