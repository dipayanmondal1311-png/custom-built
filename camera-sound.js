
document.addEventListener("DOMContentLoaded", () => {

    const shutterSound = new Audio("/sound/shutter.mp3");

    shutterSound.preload = "auto";
    shutterSound.volume = 0.35;

    document.addEventListener("click", (event) => {

        const clickable = event.target.closest(
    "button, a, [role='button'], .nav-whatsapp-trigger"
        );

        if (!clickable || clickable.disabled) return;

        // Handle navigation links
        if (
            clickable.tagName === "A" &&
            clickable.href &&
            clickable.target !== "_blank" &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.shiftKey &&
            !event.altKey
        ) {
            const url = new URL(clickable.href);

            if (url.origin !== location.origin) return;

            event.preventDefault();

            shutterSound.currentTime = 0;

            shutterSound.play().then(() => {

                shutterSound.onended = () => {
                    window.location.href = clickable.href;
                };

            }).catch(() => {
                window.location.href = clickable.href;
            });

            return;
        }

        // Normal button sound
        shutterSound.currentTime = 0;
        shutterSound.play().catch(() => {});

    });

});
