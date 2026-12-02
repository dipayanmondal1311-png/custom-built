
document.addEventListener("DOMContentLoaded", () => {

    const shutterSound = new Audio("/sound/shutter.mp3");

    shutterSound.preload = "auto";
    shutterSound.volume = 0.35;

    document.addEventListener("click", (event) => {

        const button = event.target.closest(
            "button, a, [role='button']"
        );

        if (!button || button.disabled) return;

        shutterSound.currentTime = 0;

        shutterSound.play().catch(() => {});

    });

});
