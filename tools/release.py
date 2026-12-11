# Prépare une nouvelle version : change le nom du cache du service worker pour que les
# téléphones téléchargent les fichiers modifiés. La progression (IndexedDB) n'est pas touchée.
# Lancer avant chaque envoi : python3 tools/release.py
import re, pathlib, datetime
sw = pathlib.Path(__file__).resolve().parent.parent / "sw.js"
cfg = pathlib.Path(__file__).resolve().parent.parent / "js/config.js"
ver = re.search(r'APP_VERSION = "([^"]+)"', cfg.read_text()).group(1)
stamp = datetime.datetime.now().strftime("%Y%m%d%H%M")
s = re.sub(r'const CACHE = "[^"]+";', f'const CACHE = "rdp-{ver}-{stamp}";', sw.read_text())
sw.write_text(s)
print("cache", f"rdp-{ver}-{stamp}")
