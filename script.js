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
    if (!video.duration || !isFinite(video.duration)) {
        return;
    }

    const percent = (video.currentTime / video.duration) * 100;

    progressBar.style.flexBasis = percent + "%";
    progressBar.style.width = percent + "%";
    progressBar.style.flexGrow = "0";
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

// Play/Pause event listeners
video.addEventListener('click', togglePlay);
toggle.addEventListener('click', togglePlay);

video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('ended', updateButton);

// Progress bar event listeners
video.addEventListener('timeupdate', handleProgress);
video.addEventListener('loadedmetadata', handleProgress);
video.addEventListener('durationchange', handleProgress);

// Volume and speed controls
ranges.forEach(range => {
    range.addEventListener('input', handleRangeUpdate);
    range.addEventListener('change', handleRangeUpdate);
});

// Skip buttons
skipButtons.forEach(button => {
    button.addEventListener('click', skip);
});

// Progress bar seeking
let mouseDown = false;

progress.addEventListener('click', scrub);

progress.addEventListener('mousedown', () => {
    mouseDown = true;
});

progress.addEventListener('mouseup', () => {
    mouseDown = false;
});

progress.addEventListener('mousemove', event => {
    if (mouseDown) {
        scrub(event);
    }
});

document.addEventListener('mouseup', () => {
    mouseDown = false;
});

// Handle video loading errors
video.addEventListener('error', () => {
    console.error('Unable to load video: download.mp4');
});

// Initialize controls
updateButton();
handleProgress();