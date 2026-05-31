function openModal(src) {
    const modal = document.getElementById('modalOverlay');
    const modalIframe = document.getElementById('modalIframe');
    
    modalIframe.src = src;
    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('modalOverlay');
    const modalIframe = document.getElementById('modalIframe');
    
    modal.style.display = 'none';
    modalIframe.src = ''; 
}

document.getElementById('modalOverlay').addEventListener('click', function(event) {
    if (event.target === this) {
    closeModal();
    }
});