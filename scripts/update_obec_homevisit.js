// scripts/update_obec_homevisit.js
// Script to replace Home Visit module with the official 4-page OBEC (สพฐ.) Home Visit Form

const fs = require('fs');
const path = require('path');

// Helper to generate digit boxes for 13-digit Thai National ID
function renderCitizenIdBoxes(idStr = '') {
  const digits = (idStr || '').replace(/\D/g, '').padEnd(13, ' ').slice(0, 13).split('');
  return `<div style="display:inline-flex; gap:2px; vertical-align:middle; margin-left:4px;">
    ${digits.map(d => `<span style="display:inline-block; width:16px; height:20px; border:1px solid #000; text-align:center; line-height:20px; font-weight:bold; font-size:12pt; background:#fff;">${d.trim() || '&nbsp;'}</span>`).join('')}
  </div>`;
}

console.log('Testing script loading...');
