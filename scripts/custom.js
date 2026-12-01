window.onload = function () {
        const videoXl = document.getElementById('vid-xl');
        const videoSm = document.getElementById('vid-sm');
        document.addEventListener("click", () => {
        if (window.innerWidth >= 1024) {
            videoXl.play();
        }
        else {            
            videoSm.play();
        }
    },{ once: true });
};
