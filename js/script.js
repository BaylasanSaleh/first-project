function showDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const dateString = now.toLocaleDateString('en-US', options);
    document.getElementById('date').textContent = dateString;
}

function animateFeatures() {
    const features = document.querySelectorAll('.feature');
    
    features.forEach((feature, index) => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            feature.style.transition = 'all 0.6s ease';
            feature.style.opacity = '1';
            feature.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

function setupCodeHover() {
    const codeBlocks = document.querySelectorAll('code');
    
    codeBlocks.forEach(code => {
        code.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#4a5568';
        });
        
        code.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#2d3748';
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    console.log(' Project loaded successfully!');
    
    showDate();
    animateFeatures();
    setupCodeHover();
    
    console.log('%c=== Git Learning Project ===', 'color: #6a11cb; font-size: 14px; font-weight: bold;');
    console.log('%cRun these Git commands:', 'color: #2575fc;');
    console.log('1. git status');
    console.log('2. git add .');
    console.log('3. git commit -m "Your message"');
    console.log('4. git push origin main');
});
