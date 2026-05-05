#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const inputPath = path.join(__dirname, '../public/images.jpg');
const outputPath = path.join(__dirname, '../public/images.png');

/**
 * Utilise l'API gratuite de remove.bg pour supprimer l'arrière-plan
 * Alternative gratuite: https://www.remove.bg/api
 */
const removeBackgroundRemoveBg = () => {
  // Vous pouvez obtenir une clé gratuite sur https://remove.bg/api
  const apiKey = process.env.REMOVE_BG_API_KEY || '';
  
  if (!apiKey) {
    console.log('❌ Clé API remove.bg non trouvée');
    console.log('📝 Guide: Obtenez une clé gratuite sur https://remove.bg/api');
    console.log('💡 Ou utilisez l\'alternative avec sharp...');
    removeBackgroundSharp();
    return;
  }

  console.log('🔄 Suppression du fond blanc avec remove.bg...');

  const bitmap = fs.readFileSync(inputPath);
  const base64 = bitmap.toString('base64');

  const postData = JSON.stringify({
    image_request: {
      type: 'base64',
      image_data: base64
    },
    type: 'auto'
  });

  const options = {
    hostname: 'api.remove.bg',
    port: 443,
    path: '/v1.0/removebg',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': postData.length,
      'X-API-Key': apiKey
    }
  };

  const req = https.request(options, (res) => {
    const imageData = [];
    res.on('data', chunk => imageData.push(chunk));
    res.on('end', () => {
      if (res.statusCode === 200) {
        fs.writeFileSync(outputPath, Buffer.concat(imageData));
        console.log(`✅ Image sauvegardée: ${outputPath}`);
        console.log('🎉 L\'arrière-plan a été supprimé avec succès!');
      } else {
        console.error(`❌ Erreur ${res.statusCode}: ${res.statusMessage}`);
        removeBackgroundSharp();
      }
    });
  });

  req.on('error', (e) => {
    console.error('❌ Erreur API:', e.message);
    removeBackgroundSharp();
  });

  req.write(postData);
  req.end();
};

/**
 * Alternative: utilise sharp pour une suppression basique
 */
const removeBackgroundSharp = () => {
  console.log('🔄 Conversion avec sharp (méthode alternative)...');
  
  try {
    require.resolve('sharp');
  } catch (e) {
    console.log('📦 Installation de sharp...');
    require('child_process').execSync('npm install --save-dev sharp', { stdio: 'inherit' });
  }

  const sharp = require('sharp');

  sharp(inputPath)
    .png()
    .toFile(outputPath, (err, info) => {
      if (err) {
        console.error('❌ Erreur:', err);
        process.exit(1);
      }
      console.log(`✅ Image convertie en PNG: ${outputPath}`);
      console.log('💡 Pour une meilleure suppression, utilisez remove.bg avec clé API');
    });
};

// Lancer
if (process.env.REMOVE_BG_API_KEY) {
  removeBackgroundRemoveBg();
} else {
  removeBackgroundSharp();
}
