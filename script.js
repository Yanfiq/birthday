document.addEventListener('DOMContentLoaded', () => {
    const celebrateBtn = document.getElementById('celebrate-btn');

    // Function to launch confetti
    function launchConfetti() {
        // Simple burst
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#204051', '#3b6978', '#f2e8c4', '#cae8d5', '#ff6b6b']
        });

        // Side cannons after a small delay
        setTimeout(() => {
            var end = Date.now() + (1 * 1000);

            (function frame() {
                confetti({
                    particleCount: 5,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: ['#204051', '#3b6978', '#f2e8c4', '#cae8d5']
                });
                confetti({
                    particleCount: 5,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: ['#204051', '#3b6978', '#f2e8c4', '#cae8d5']
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());
        }, 300);
    }

    // Launch on load
    setTimeout(launchConfetti, 500);

    // Launch on click
    celebrateBtn.addEventListener('click', () => {
        launchConfetti();

        // Reveal Image
        const imageContainer = document.getElementById('image-container');
        imageContainer.classList.remove('hidden');

        // Play Video
        const videoContainer = document.getElementById('video-container');
        if (!videoContainer.classList.contains('visible')) {
            videoContainer.classList.add('visible');
            videoContainer.innerHTML = '<iframe width="560" height="315" src="https://www.youtube.com/embed/8tf-gVaHdag?autoplay=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
        }

        const messageContainer = document.getElementById('message-container');
        messageContainer.innerHTML = 'Semoga panjang umur, sehat selalu, rajin beribadah<br>rajin senam, pasiennya banyak (dan datang pas sore)';

        // Hide button after click (optional, or change text)
        celebrateBtn.style.display = 'none';
    });
});
