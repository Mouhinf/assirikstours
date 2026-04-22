const fs = require('fs');
const path = require('path');

const dir = '/home/mouhammad/assirikstours';
const files = ['index.html', 'voyages.html', 'immobilier.html', 'nettoiement.html', 'a-propos.html', 'contact.html', 'admin.html'];

files.forEach(file => {
  const filePath = path.join(dir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Font awesome already present in my generation (except admin.html, let's add it everywhere)
    if (!content.includes('font-awesome')) {
      content = content.replace('</head>', '    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">\n</head>');
    }

    // Google Fonts
    if (!content.includes('fonts.googleapis.com')) {
      content = content.replace('</head>', '    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Open+Sans&display=swap" rel="stylesheet">\n</head>');
    }

    // AOS css
    if (!content.includes('aos.css')) {
      content = content.replace('</head>', '    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">\n</head>');
    }

    // AOS js
    if (!content.includes('aos.js')) {
      content = content.replace('</body>', '    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>\n</body>');
    }

    // Hamburger
    content = content.replace(/class="menu-toggle"/g, 'class="hamburger"');
    content = content.replace(/id="menu-toggle"/g, 'id="hamburger"');

    fs.writeFileSync(filePath, content, 'utf8');
  }
});

// Fix main.js
const mainJsPath = path.join(dir, 'js', 'main.js');
if (fs.existsSync(mainJsPath)) {
  let mainJs = fs.readFileSync(mainJsPath, 'utf8');
  
  mainJs = mainJs.replace(/menu-toggle/g, 'hamburger');
  mainJs = mainJs.replace(/menuToggle/g, 'hamburgerBtn');
  mainJs = mainJs.replace(/\.active/g, '.nav-open');
  
  if (!mainJs.includes('AOS.init')) {
    mainJs += `\n// Initialisation AOS\nAOS.init({ duration: 800, easing: 'ease-in-out', once: true });\n`;
  }
  fs.writeFileSync(mainJsPath, mainJs, 'utf8');
}

// Fix responsive.css
const cssPath = path.join(dir, 'css', 'responsive.css');
if (fs.existsSync(cssPath)) {
  let css = fs.readFileSync(cssPath, 'utf8');
  css = css.replace(/\.menu-toggle/g, '.hamburger');
  css = css.replace(/\.main-nav\.active/g, '.main-nav.nav-open');
  fs.writeFileSync(cssPath, css, 'utf8');
}

console.log("Fixes applied.");
