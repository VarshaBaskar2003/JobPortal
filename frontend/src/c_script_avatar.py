import os
import glob
import re

src_dir = r"c:\Users\abinash\Desktop\React+Django\job-portal\frontend\src"

for fpath in glob.glob(os.path.join(src_dir, "*Page.jsx")):
    with open(fpath, "r", encoding="utf-8") as f:
        content = f.read()

    # fix handle for username
    modified = False
    
    if "Hello, {username}" in content:
        content = content.replace("Hello, {username}", 'Hello, {username || "User"}')
        modified = True
        
    avatar_pattern = r'<div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">\s*(V|\{username\.charAt\(0\)\.toUpperCase\(\)\s*\})\s*</div>'
    def replace_avatar(match):
        return '<div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">\n                            {username ? username[0].toUpperCase() : "U"}\n                        </div>'
    
    new_content = re.sub(avatar_pattern, replace_avatar, content)
    if new_content != content:
        content = new_content
        modified = True

    if modified:
        with open(fpath, "w", encoding="utf-8") as f:
            f.write(content)

print("done")
