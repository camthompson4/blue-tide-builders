window.addEventListener('DOMContentLoaded', () => {
    const tests = {
        css: {
            'brand-colors.css': false,
            'main.css': false
        },
        images: {
            'logo.png': false,
            'hero-bg.jpg': false,
            'projects/project1.jpg': false
        }
    };

    // Test CSS files
    document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
        const href = link.getAttribute('href');
        if (href.includes('brand-colors.css')) tests.css['brand-colors.css'] = true;
        if (href.includes('main.css')) tests.css['main.css'] = true;
    });

    // Test images
    const testImage = (src) => {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = src;
        });
    };

    // Log results
    console.log('🔍 Testing website resources...');
    console.log('\nCSS Files:');
    Object.entries(tests.css).forEach(([file, loaded]) => {
        console.log(`${loaded ? '✅' : '❌'} ${file}`);
    });

    // Test images and log results
    Promise.all([
        testImage('assets/logo.png'),
        testImage('assets/hero-bg.jpg'),
        testImage('assets/projects/project1.jpg')
    ]).then(results => {
        console.log('\nImages:');
        const imageFiles = Object.keys(tests.images);
        results.forEach((loaded, i) => {
            console.log(`${loaded ? '✅' : '❌'} ${imageFiles[i]}`);
        });
    });
}); 