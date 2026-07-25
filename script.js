document.addEventListener('DOMContentLoaded', () => {
    // Scroll-Locked Timeline Logic
    const section = document.getElementById('experiences');
    const timeline = document.getElementById('timeline');
    const rightPanel = document.querySelector('.experiences-right');

    window.addEventListener('scroll', () => {
        if (!section || !timeline || !rightPanel) return;

        const rect = section.getBoundingClientRect();
        
        // Check if the section is currently pinned (sticky) in the viewport
        if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
            
            // Calculate how far we've scrolled through the pinned section (0 to 1)
            const scrollDistance = rect.height - window.innerHeight;
            let progress = -rect.top / scrollDistance;
            
            // Cap progress between 0 and 1
            progress = Math.max(0, Math.min(1, progress));

            // Calculate the maximum distance the timeline can move up
            // It needs to move up by its own height minus the visible container height
            const maxTranslate = timeline.scrollHeight - rightPanel.clientHeight + 100; // 100px padding buffer

            // Move the timeline up based on scroll progress
            if (maxTranslate > 0) {
                timeline.style.transform = `translateY(-${progress * maxTranslate}px)`;
            }
            
        } else if (rect.top > 0) {
            // Section is below viewport, reset to top
            timeline.style.transform = `translateY(0px)`;
        } else if (rect.bottom < window.innerHeight) {
            // Section is above viewport, snap to bottom
            const maxTranslate = timeline.scrollHeight - rightPanel.clientHeight + 100;
            if (maxTranslate > 0) {
                timeline.style.transform = `translateY(-${maxTranslate}px)`;
            }
        }
    });
});

