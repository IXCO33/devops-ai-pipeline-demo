param([string]$msg = "Update capacity portal")
git add .
git commit -m "$msg"
git push -u origin HEAD