"""Build the static Pages directory without changing any archived HTML."""
import hashlib
import json
import shutil
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
site = Path(sys.argv[1]).resolve()
if site == root or site in root.parents:
    raise SystemExit("Choose a separate output folder")
site.mkdir(exist_ok=True, parents=True)
(site / '.nojekyll').write_bytes(b'')
shutil.copyfile(root / 'index.html', site / 'index.html')
shutil.copytree(root / 'site', site / 'site', dirs_exist_ok=True)
checks = {name: sha for sha, name in (line.split() for line in
          (root / 'SHA256SUMS').read_text().splitlines())}
versions = json.loads((root / 'site/versions.js').read_text(encoding='utf8').split('=',1)[1].strip().rstrip(';'))
assert set(checks) == {row['v'] + '/game.html' for row in versions}
for name, sha in checks.items():
    original = (root / name).read_bytes()
    assert hashlib.sha256(original).hexdigest() == sha
    # Legacy games reuse the same progress, audio library and high score keys.
    # Patch only the document of this version. No storage is cleared or migrated.
    prefix = 'pixel-ninja-run/' + name.split('/')[0] + '/'
    tag = ("""<script data-archive>
(() => {
  const prefix = """ + json.dumps(prefix) + """;
  function separate(proto, names) {
    for (const method of names) {
      const native = proto[method];
      if (!native) continue;
      proto[method] = function(key, ...args) {
        return native.call(this, prefix + key, ...args);
      };
    }
  }
  if (window.Storage) separate(Storage.prototype, ['getItem','setItem','removeItem']);
  if (window.IDBFactory) separate(IDBFactory.prototype, ['open','deleteDatabase']);
})();
</script>""").encode()
    marker = b'<head>'
    assert marker in original
    dest = site / name
    dest.parent.mkdir(exist_ok=True)
    # Keep the encoding declaration near the beginning of the file.
    offset = original.index(b'>',original.index(b'<meta charset='))+1
    dest.write_bytes(original[:offset]+tag+original[offset:])
print('Pages ready:',len(checks),'games')
