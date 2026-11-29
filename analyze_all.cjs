const fs = require('fs');
const readline = require('readline');

async function analyzeAllPrompts() {
  const fileStream = fs.createReadStream('C:/Users/trung/.gemini/antigravity/brain/085d834b-1f73-4163-8913-7eee76d96173/.system_generated/logs/transcript.jsonl');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });
  let count = 0;
  for await (const line of rl) {
    if (!line.trim()) continue;
    try {
      const obj = JSON.parse(line);
      if (obj.type === 'USER_INPUT') {
        count++;
        const content = obj.content || '';
        const media = obj.media || [];
        console.log(`[USER_INPUT #${count}] (${obj.created_at})`);
        console.log(content.trim());
        if (media.length > 0) {
          console.log('  ATTACHED MEDIA:', media.map(m => m.uri));
        }
        console.log('--------------------------------------------------');
      }
    } catch (e) {}
  }
}
analyzeAllPrompts();
