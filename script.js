// Pause the counter video when the visitor switches away from the page.
const counterVideo = document.querySelector('#counter video');
document.addEventListener('visibilitychange', () => {
if (document.hidden && counterVideo) counterVideo.pause();
});
