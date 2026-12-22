const fs = require('fs');
const html = fs.readFileSync('chat_studio_pro.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
try {
  new Function(script);
  print("No syntax errors.");
} catch (e) {
  console.error("Syntax error:", e);
}
