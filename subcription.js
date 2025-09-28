

function showImage(imageId) {
    var images = document.getElementsByClassName('image-container');
    for (var i = 0; i < images.length; i++) {
        images[i].style.display = 'none';
    }
    document.getElementById(imageId).style.display = 'flex';
}


