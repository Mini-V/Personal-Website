function expandImage(clickedThumbnail) {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("expandedImg");
  
  modal.style.display = "block";
  modalImg.src = clickedThumbnail.src;
}

function closeModal() {
  document.getElementById("imageModal").style.display = "none";
}