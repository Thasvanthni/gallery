function upDate(previewPic) {
  console.log("Hovered on:", previewPic.alt);
  const imageDiv = document.getElementById("image");

  // Change text to artwork title (from alt)
  imageDiv.textContent = previewPic.alt;

  // Change background to the artwork image
  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

function undo() {
  console.log("Undo triggered");
  const imageDiv = document.getElementById("image");

  // Reset to original state
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Hover over an artwork below to display here.";
}
