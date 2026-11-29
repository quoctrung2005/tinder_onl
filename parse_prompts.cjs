const fs = require('fs');
const readline = require('readline');

async function extractUserPrompts() {
  const fileStream = fs.createReadStream('C:/Users/trung/.gemini/antigravity/brain/085d834b-1f73-4163-8913-7eee76d96173/.system_generated/logs/transcript.jsonl');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });
  let count = 0;
  for await (const line of rl) {
    if (!line.trim()) continue;
    try {
      const obj = JSON.parse(line);
      if (obj.type === 'USER_INPUT') {
        count++;
        console.log(`[#${count}] (${obj.created_at}) ${obj.content || ''}`);
        if (obj.media && obj.media.length) {
          console.log(`    Media:`, obj.media.map(m => m.uri));
        }
      }
    } catch (e) {}
  }
}
extractUserPrompts();
