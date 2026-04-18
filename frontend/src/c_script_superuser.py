import os
import glob
import re

src_dir = r"c:\Users\abinash\Desktop\React+Django\job-portal\frontend\src"

for fpath in glob.glob(os.path.join(src_dir, "*Page.jsx")):
    with open(fpath, "r", encoding="utf-8") as f:
        content = f.read()

    modified = False

    # 1. Update handleLogout to also remove isSuperuser
    if 'localStorage.removeItem("username");' in content and 'localStorage.removeItem("isSuperuser");' not in content:
        content = content.replace('localStorage.removeItem("username");', 'localStorage.removeItem("username");\n        localStorage.removeItem("isSuperuser");')
        modified = True

    # 2. Add const isSuperuser = localStorage.getItem("isSuperuser") === "true"; 
    # to the top of components if it has "Post a Job" or "Manage Applications" NavLinks
    # Wait, ALL pages might have handleLogout, let's just make sure isSuperuser is defined if needed.
    needs_superuser = False
    
    if 'localStorage.removeItem("isSuperuser");' in content or '/post-job' in content: 
         needs_superuser = True

    if ('"/post-job"' in content or '"/manage-applications"' in content) and 'const isSuperuser =' not in content:
        component_match = re.search(r'export default function \w+\(.*\) \{', content)
        if component_match:
            insert_idx = component_match.end() + 1
            content = content[:insert_idx] + '\n    const isSuperuser = localStorage.getItem("isSuperuser") === "true";\n' + content[insert_idx:]
            modified = True

    # 3. Only render Post a Job and Manage Applications if isSuperuser
    def wrap_navlink(match):
        full_match = match.group(0)
        return f'{{isSuperuser && ({full_match})}}'

    if not '{isSuperuser &&' in content:
        old_content = content
        content = re.sub(r'<NavLink[^>]*to="/post-job"[^>]*>.*?</NavLink>', wrap_navlink, content)
        content = re.sub(r'<NavLink[^>]*to="/manage-applications"[^>]*>.*?</NavLink>', wrap_navlink, content)
        if old_content != content:
            modified = True

    # 4. In PostJobPage and ManageApplicationsPage, redirect non-superusers.
    if ("PostJobPage" in fpath or "ManageApplicationsPage" in fpath) and 'navigate("/jobs");' not in content:
        insert_code = """
    useEffect(() => {
        if (!isSuperuser) {
            navigate("/jobs");
        }
    }, [isSuperuser, navigate]);
"""
        if 'useEffect' not in content:
            content = re.sub(r"import React[^;'\"]*", lambda m: m.group(0) + ", { useEffect }", content, count=1)
        
        content = content.replace('const isSuperuser = localStorage.getItem("isSuperuser") === "true";', 'const isSuperuser = localStorage.getItem("isSuperuser") === "true";\n' + insert_code)
        modified = True

    if modified:
        with open(fpath, "w", encoding="utf-8") as f:
            f.write(content)

print("done")
