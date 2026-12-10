document.addEventListener('DOMContentLoaded', function() {

    const lightboxHTML = `
        <div id="lightbox-overlay" style="display:none; position:fixed; z-index:99999; top:0; left:0; width:100%; height:100%; background-color:rgba(0,0,0,0.9); justify-content:center; align-items:center; opacity:0; transition:opacity 0.3s ease;">
            <span id="lightbox-close" style="position:absolute; top:20px; right:30px; color:white; font-size:50px; font-weight:bold; cursor:pointer;">&times;</span>

            <img id="lightbox-image"
                 src=""
                 alt="Imagem ampliada"
                 style="max-width:90%; max-height:90%; border:3px solid #fff; border-radius:4px; box-shadow:0 0 30px rgba(0,0,0,0.6); transform:scale(0.9); transition:transform 0.3s ease;">
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', lightboxHTML);

    const overlay = document.getElementById('lightbox-overlay');
    const lightboxImg = document.getElementById('lightbox-image');
    const closeBtn = document.getElementById('lightbox-close');

    const images = document.querySelectorAll('img');

    images.forEach(image => {

        image.style.cursor = 'zoom-in';

        image.addEventListener('click', function(e) {

            if (this.id === 'lightbox-image') return;

            e.preventDefault();

            lightboxImg.src = this.src;
            lightboxImg.alt = this.alt || '';

            overlay.style.display = 'flex';

            setTimeout(() => {
                overlay.style.opacity = '1';
                lightboxImg.style.transform = 'scale(1)';
            }, 10);

            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() {

        overlay.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.9)';

        setTimeout(() => {
            overlay.style.display = 'none';
            lightboxImg.src = '';
            document.body.style.overflow = '';
        }, 300);
    }

    closeBtn.addEventListener('click', closeLightbox);

    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });

});
