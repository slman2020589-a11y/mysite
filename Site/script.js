// Default Configuration
const DEFAULT_CONFIG = {
    name: "Leeno",
    welcomeImage: "download.jpg",
    message: "Well HAPPY 14 BIRTHDAY LELE, I wish you always to live happily and never feel sorrow, I wish you always to be fine and okay everyday, you are the prettiest, the most beautiful, the cutest, the loveliest, no matter what you will always be number 1 to me in everything my dear, things will change and you might face obstacles in life, I know you can do it and overcome them, I am proud of you always and all the time, I will always love you, adore you, appreciate you and cherish you because you are everything to me my princess, MMMMWWAAAHHH, العمر كله يارب وكل عام وانتي بخير يعيون سلومي",
    musicLink: "",
    gallery: [
        "5805531762891886114.jpg",
        "5805531762891886116.jpg",
        "5805531762891886118.jpg",
        "5805531762891886117.jpg",
        "5805531762891886115.jpg",
        "5807783562705570970.jpg",
    ]
};

// State
let config = JSON.parse(localStorage.getItem('bunny_config')) || DEFAULT_CONFIG;
let currentStep = 1;

// Elements
const app = document.getElementById('app');
const editPanel = document.getElementById('edit-panel');
const editToggle = document.getElementById('edit-toggle');

// Init
function init() {
    render();
    setupListeners();
}

// Navigation
function nextStep(step) {
    document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
    document.getElementById(`step-${step}`).classList.add('active');
    currentStep = step;
}

// Render Content
function render() {
    // Text
    document.getElementById('display-name').textContent = config.name;
    document.getElementById('display-message').textContent = config.message;
    
    // Images
    if (config.welcomeImage) {
        document.getElementById('welcome-img').src = config.welcomeImage;
    }

    // Gallery
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = '';
    config.gallery.forEach((src, index) => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.title = "Click or Drag & Drop to change photo";
        
        if (src) {
            div.innerHTML = `<img src="${src}">`;
        } else {
            div.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#ccc;font-size:2rem;">+</div>`;
        }
        
        div.onclick = () => triggerGalleryUpload(index);
        
        // Drag and Drop
        div.addEventListener('dragover', (e) => {
            e.preventDefault();
            div.classList.add('drag-over');
        });
        
        div.addEventListener('dragleave', () => {
            div.classList.remove('drag-over');
        });
        
        div.addEventListener('drop', (e) => {
            e.preventDefault();
            div.classList.remove('drag-over');
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    config.gallery[index] = reader.result;
                    localStorage.setItem('bunny_config', JSON.stringify(config));
                    render();
                };
                reader.readAsDataURL(file);
            }
        });

        galleryGrid.appendChild(div);
    });

    // Inputs
    document.getElementById('input-name').value = config.name;
    document.getElementById('input-message').value = config.message;
    document.getElementById('input-music').value = config.musicLink;
}

// Listeners
function setupListeners() {
    editToggle.addEventListener('click', () => {
        editPanel.classList.toggle('hidden');
    });

    document.getElementById('save-btn').addEventListener('click', () => {
        config.name = document.getElementById('input-name').value;
        config.message = document.getElementById('input-message').value;
        config.musicLink = document.getElementById('input-music').value;
        
        localStorage.setItem('bunny_config', JSON.stringify(config));
        render();
        editPanel.classList.add('hidden');
        alert('Saved! ✨');
    });

    // Image Uploads
    document.getElementById('input-welcome-img').addEventListener('change', (e) => {
        handleImageUpload(e.target, (base64) => {
            config.welcomeImage = base64;
            localStorage.setItem('bunny_config', JSON.stringify(config));
            render();
        });
    });

    document.querySelectorAll('.gallery-input').forEach(input => {
        input.addEventListener('change', (e) => {
            const index = e.target.dataset.index;
            handleImageUpload(e.target, (base64) => {
                config.gallery[index] = base64;
                localStorage.setItem('bunny_config', JSON.stringify(config));
                render();
            });
        });
    });
}

// Helper to trigger hidden file input
function triggerGalleryUpload(index) {
    // Create a temporary file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
        handleImageUpload(e.target, (base64) => {
            config.gallery[index] = base64;
            localStorage.setItem('bunny_config', JSON.stringify(config));
            render();
        });
    };
    input.click();
}

function handleImageUpload(input, callback) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => callback(reader.result);
        reader.readAsDataURL(file);
    }
}

// Surprise Logic
window.handleYes = function() {
    document.getElementById('question-view').classList.add('hidden');
    document.getElementById('surprise-view').classList.remove('hidden');
    
    // Confetti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD1DC', '#C1E1FF', '#FFF9FB']
    });

    // Music
    const container = document.getElementById('music-container');
    const embedUrl = getEmbedUrl(config.musicLink);
    
    if (embedUrl) {
        container.innerHTML = `<iframe src="${embedUrl}" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    }
};

window.handleNo = function() {
    const msg = document.getElementById('no-message');
    msg.classList.remove('hidden');
    setTimeout(() => msg.classList.add('hidden'), 3000);
};

window.nextStep = nextStep;

function getEmbedUrl(url) {
    if (!url) return null;
    const ytMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`;
    
    const spotifyMatch = url.match(/open\.spotify\.com\/(track|playlist|album)\/([a-zA-Z0-9]+)/);
    if (spotifyMatch) return `https://open.spotify.com/embed/${spotifyMatch[1]}/${spotifyMatch[2]}`;
    
    return null;
}

// Start
init();
