const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');

dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.style.border = "2px dashed blue";
});

dropzone.addEventListener('dragleave', () => {
    dropzone.style.border = "2px dashed #ccc";
});

dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.style.border = "2px dashed #ccc";

    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
});

dropzone.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) uploadFile(file);
});

function uploadFile(file) {
    const formData = new FormData();
    formData.append("file", file);

    fetch("http://localhost:3000/upload", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => console.log("Uploaded:", data))
    .catch(err => console.error(err));
}