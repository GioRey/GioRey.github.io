/**
 * @fileoverview Suite de pruebas de integridad para el portafolio estático GioRey.
 * Verifica la estructura de index.html, hojas de estilo modulares, recursos de imagen,
 * anclas internas, enlaces a aplicaciones en línea, app-ads.txt y limpieza del stack anterior.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

/**
 * Lee un archivo relativo a la raíz del proyecto como UTF-8.
 * @param {string} relativePath Ruta relativa desde la raíz del repositorio.
 * @returns {string} Contenido del archivo.
 */
function readProjectFile(relativePath) {
  return fs.readFileSync(path.join(ROOT_DIR, relativePath), 'utf8');
}

/**
 * Comprueba si una ruta relativa a la raíz del repositorio existe.
 * @param {string} relativePath Ruta relativa desde la raíz del repositorio.
 * @returns {boolean} True si el archivo o carpeta existe.
 */
function existsInProject(relativePath) {
  return fs.existsSync(path.join(ROOT_DIR, relativePath));
}

test('index.html existe y no contiene residuos de React ni Vite', () => {
  assert.ok(existsInProject('index.html'), 'Debe existir index.html en la raíz');
  const html = readProjectFile('index.html');

  assert.match(html, /^<!DOCTYPE html>/i, 'Debe iniciar con <!DOCTYPE html>');
  assert.doesNotMatch(html, /src\/main\.jsx/, 'No debe referenciar src/main.jsx');
  assert.doesNotMatch(html, /vite\.svg/, 'No debe referenciar vite.svg');
  assert.doesNotMatch(html, /<script\b/i, 'No debe requerir etiquetas <script>');
});

test('Las hojas de estilo CSS modulares existen y están enlazadas en index.html', () => {
  const html = readProjectFile('index.html');
  const expectedStylesheets = [
    'css/variables.css',
    'css/base.css',
    'css/layout.css',
    'css/components.css',
  ];

  for (const sheet of expectedStylesheets) {
    assert.ok(
      html.includes(`href="${sheet}"`),
      `index.html debe enlazar ${sheet}`
    );
    assert.ok(existsInProject(sheet), `El archivo ${sheet} debe existir`);
    const content = readProjectFile(sheet);
    assert.ok(content.trim().length > 0, `${sheet} no debe estar vacío`);
  }
});

test('Todas las imágenes locales referenciadas en index.html existen en disco', () => {
  const html = readProjectFile('index.html');
  const imgSrcMatches = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)];

  assert.ok(imgSrcMatches.length > 0, 'Debe haber imágenes de proyectos en index.html');
  assert.ok(
    html.includes('src="images/horoscopo_1024x500.png"'),
    'Horóscopo Diario debe usar images/horoscopo_1024x500.png'
  );
  assert.ok(
    html.includes('src="images/adogtame_1024x500.png"'),
    'aDogtame debe usar images/adogtame_1024x500.png'
  );

  for (const match of imgSrcMatches) {
    const src = match[1];
    if (!src.startsWith('http') && !src.startsWith('data:')) {
      assert.ok(
        existsInProject(src),
        `La imagen referenciada "${src}" debe existir en el proyecto`
      );
    }
  }
});

test('Todas las anclas internas (#id) apuntan a un id existente en index.html', () => {
  const html = readProjectFile('index.html');
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const internalLinks = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);

  assert.ok(internalLinks.length > 0, 'Debe haber enlaces de navegación interna');

  for (const targetId of internalLinks) {
    assert.ok(
      ids.has(targetId),
      `El enlace interno "#${targetId}" debe apuntar a un id existente`
    );
  }
});

test('Incluye las 2 nuevas apps en Google Play y las aplicaciones ya en línea', () => {
  const html = readProjectFile('index.html');
  const requiredUrls = [
    'https://play.google.com/store/apps/details?id=com.giorey.horoscopodiario',
    'https://play.google.com/store/apps/details?id=com.giorey.aDogtame',
    'https://play.google.com/store/apps/details?id=com.ari',
    'https://play.google.com/store/apps/details?id=com.oneelite',
    'https://play.google.com/store/apps/details?id=com.appgoritmo.lomataurina',
    'https://play.google.com/store/apps/details?id=com.talentohits.radio',
    'https://play.google.com/store/apps/details?id=com.appgoritmomx.donwilly',
    'https://pub.dev/packages/floating_menu_panel',
    'https://pub.dev/packages/loading_pulse',
    'https://github.com/GioRey/animated_fav_button',
  ];

  for (const url of requiredUrls) {
    assert.ok(
      html.includes(`href="${url}"`),
      `index.html debe incluir el enlace a ${url}`
    );
  }

  assert.match(
    html,
    /Horóscopo Diario[\s\S]*?Kotlin[\s\S]*?Jetpack Compose/,
    'Horóscopo Diario debe indicar stack Android con Kotlin y Jetpack Compose'
  );
});

test('app-ads.txt está ubicado en la raíz del repositorio', () => {
  assert.ok(existsInProject('app-ads.txt'), 'app-ads.txt debe existir en la raíz');
  const content = readProjectFile('app-ads.txt');
  assert.match(content, /pub-5101076133569346/, 'app-ads.txt debe conservar el Publisher ID');
});

test('Archivos legacy de React, Vite y plantilla antigua fueron eliminados', () => {
  const removedPaths = [
    'src',
    'public',
    'assets',
    'package.json',
    'package-lock.json',
    'vite.config.js',
    'eslint.config.js',
  ];

  for (const legacyPath of removedPaths) {
    assert.equal(
      existsInProject(legacyPath),
      false,
      `"${legacyPath}" debería haber sido eliminado`
    );
  }
});
