const images = ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'];
const targetImage = document.querySelector('.profile img');
let i = 1;

targetImage.addEventListener('click', () => {

    targetImage.style.opacity = '0';

    setTimeout(() => {

        if (i === images.length - 1) {
            i = 0;
        }

        targetImage.src = 'img/' + images[i];
        i++;

        targetImage.style.opacity = '1';

    }, 200);

});