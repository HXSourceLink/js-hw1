function upDate(previewPic) {
    // 1. Find the element with the id of "image" (the big indigo panel)
    const imageDiv = document.getElementById('image');
    
    // 2. Change the background image URL to the href or src of the hovered thumbnail
    // Note: If your HTML uses 'alt' text, we can also swap the text inside the div
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    
    // 3. Change the text of the big panel to match the alt text of the thumbnail
    imageDiv.innerHTML = previewPic.alt;
}

function unDo() {
    // 1. Find the element with the id of "image"
    const imageDiv = document.getElementById('image');
    
    // 2. Reset the background image back to empty/none
    imageDiv.style.backgroundImage = "url('')";
    
    // 3. Reset the text back to the original message
    imageDiv.innerHTML = "Hover over an image below to display here.";
}