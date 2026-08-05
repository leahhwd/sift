console.log("content.js loaded");

/*Add content script logic here, functions to scan page and identify trigger words */

const images = document.querySelectorAll("img");

console.log(images.length, "images found");

images.forEach(img => {
    img.classList.add("sift-blur");
});

const videos = document.querySelectorAll("video");

videos.forEach(video => {
    video.classList.add("sift-blur");
});