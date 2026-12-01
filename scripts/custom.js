window.onload = function () {
    setTimeout(() => {
        const videoXl = document.getElementById('vid-xl');
        const videoSm = document.getElementById('vid-sm');

        if (window.innerWidth >= 1024) {
            console.log('Playing video for larger screens');
            videoXl.play();
        }
        else {            
            videoSm.play();
        }
    }, 2000);
};
