import glob
import os

ROOT_DIR = r"c:\Users\yoruk\Downloads\sadece-kutu-website"
html_files = glob.glob(os.path.join(ROOT_DIR, "*.html"))

target_old = '<div class="logo-box"><i class="fa-solid fa-box-open"></i></div>'
target_new = '<div class="logo-box"><img src="assets/favicon.svg" alt="VERDEXA Logo" width="44" height="44"></div>'

updated = 0
for hf in html_files:
    with open(hf, 'r', encoding='utf-8') as f:
        content = f.read()
    if target_old in content:
        content = content.replace(target_old, target_new)
        with open(hf, 'w', encoding='utf-8') as f:
            f.write(content)
        updated += 1
        print(f"Updated logo in: {os.path.basename(hf)}")

print(f"Total HTML files updated with favicon logo: {updated}")

