import os
import glob
import re

src_dir = r"c:\Users\abinash\Desktop\React+Django\job-portal\frontend\src"

for fpath in glob.glob(os.path.join(src_dir, "*Page.jsx")):
    with open(fpath, "r", encoding="utf-8") as f:
        content = f.read()

    # if the file isn't one of the ones with the header, skip
    if 'className="flex items-center gap-4"' not in content:
        continue
    if "handleLogout" in content:
        continue

    # 1. Add useNavigate if missing
    if "useNavigate" not in content and "react-router-dom" in content:
        # replace { NavLink } with { NavLink, useNavigate }
        content = re.sub(r'import\s+\{\s*([^\}]+)\s*\}\s+from\s+[\'"]react-router-dom[\'"];',
                         lambda m: f'import {{ {m.group(1)}, useNavigate }} from "react-router-dom";' if 'useNavigate' not in m.group(1) else m.group(0),
                         content)
    elif "useNavigate" not in content:
        content = 'import { useNavigate } from "react-router-dom";\n' + content

    # 2. Add handleLogout inside the component. We look for 'export default function ...'
    component_start_match = re.search(r'export default function \w+\(.*\) \{', content)
    if component_start_match:
        insert_idx = component_start_match.end() + 1
        
        logout_func = """
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("username");
        navigate("/login");
    };
"""
        content = content[:insert_idx] + logout_func + content[insert_idx:]

    # 3. Add the logout button
    import_match = re.search(r'<div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">.*?</div>', content, re.DOTALL)
    if import_match:
        btn_idx = import_match.end()
        btn_code = '\n                        <button onClick={handleLogout} className="text-sm text-red-600 hover:text-red-800 font-medium ml-2">Logout</button>'
        content = content[:btn_idx] + btn_code + content[btn_idx:]

    with open(fpath, "w", encoding="utf-8") as f:
        f.write(content)
print("done")
