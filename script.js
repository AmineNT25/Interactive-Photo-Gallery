
function upDate(previewPic) {
    console.log("upDate event triggered!");

    console.log("Alt:", previewPic.alt);
    console.log("Source:", previewPic.src);

    document.getElementById("image").innerHTML = previewPic.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function unDo() {
    console.log("unDo event triggered!");

    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";

    document.getElementById("image").style.backgroundImage =
        "url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e')";
}

function addTabindex() {
    console.log("addTabindex event triggered!");

    let images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}
