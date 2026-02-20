const fs = require('fs');
const { createCanvas } = require('canvas');
const path = require('path');

function generateSequence(folder, count, color1, color2) {
    const dir = path.join(__dirname, 'public', 'images', folder);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    for (let i = 1; i <= count; i++) {
        const canvas = createCanvas(800, 600);
        const ctx = canvas.getContext('2d');

        // Gradient background
        const gradient = ctx.createLinearGradient(0, 0, 800, 600);
        const ratio = i / count;
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 800, 600);

        // Subtle shapes
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        for (let j = 0; j < 5; j++) {
            ctx.beginPath();
            ctx.arc(400 + Math.sin(i * 0.1 + j) * 100, 300 + Math.cos(i * 0.1 + j) * 100, 50, 0, Math.PI * 2);
            ctx.fill();
        }

        // Border
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, 760, 560);

        const buffer = canvas.toBuffer('image/jpeg');
        fs.writeFileSync(path.join(dir, `${i}.jpg`), buffer);
    }
}

console.log('Generating placeholders...');
generateSequence('story', 60, '#3B82F6', '#8B5CF6');
generateSequence('explosion', 60, '#ef4444', '#f59e0b');
console.log('Done!');
