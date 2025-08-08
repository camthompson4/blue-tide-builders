// Create a simple placeholder logo
const canvas = document.createElement('canvas');
canvas.width = 200;
canvas.height = 60;
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#bae2f1';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = '#000';
ctx.font = '24px Montserrat';
ctx.fillText('Blue Tide', 20, 35);
canvas.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    // Save as logo.png
}); 