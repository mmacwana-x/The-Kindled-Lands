"""Run before each push: gives every code file a new address when its contents change,
so a browser can never mix an old saved file with a new page."""
import hashlib, json, re
FILES = ['game.js', 'questions.js', 'bank.js', 'hints.js', 'guide.js', 'items.js', 'world.js', 'models.js']
tag = lambda f: f + '?v=' + hashlib.sha256(open(f, 'rb').read()).hexdigest()[:10]
page = open('index.html').read()
imports = json.loads(re.search(r'<script type="importmap">(.*?)</script>', page, re.S).group(1))['imports']
imports = {k: v for k, v in imports.items() if not k.startswith('./')} | {'./' + f: './' + tag(f) for f in FILES}
page = re.sub(r'(<script type="importmap">).*?(</script>)', lambda m: m[1] + json.dumps({'imports': imports}) + m[2], page, flags=re.S)
page = re.sub(r'href="style\.css[^"]*"', f'href="{tag("style.css")}"', page)
page = re.sub(r'src="game\.js[^"]*"', f'src="{tag("game.js")}"', page)
open('index.html', 'w').write(page)
