export function demarrerSlider (id, chemin, nombrePhotos) {

    const photoSlider = document.getElementById(id);

    let numeroPhoto = 1;

    function changerPhoto() {
        numeroPhoto++;

        if (numeroPhoto > nombrePhotos) {
            numeroPhoto = 1;
        }

        photoSlider.src = `${chemin}${numeroPhoto}.png`;
    }

    setInterval(changerPhoto, 5000);
}