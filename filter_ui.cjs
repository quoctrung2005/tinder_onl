const fs = require('fs');
let text;
try {
  text = fs.readFileSync('all_prompts.txt', 'utf16le');
} catch (e) {
  text = fs.readFileSync('all_prompts.txt', 'utf8');
}
const blocks = text.split('--------------------------------------------------');
let count = 0;
blocks.forEach((b) => {
  if (b.includes('http') || b.includes('ATTACHED MEDIA') || b.includes('giao diện') || b.includes('học') || b.includes('app') || b.includes('tiktok') || b.includes('tinder') || b.includes('admin') || b.includes('dashboard') || b.includes('match')) {
    count++;
    console.log(`### MỤC ${count}:`);
    console.log(b.trim());
    console.log('\n==================================================\n');
  }
});
