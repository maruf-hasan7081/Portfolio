# Vercel: https://vercel.com/docs/cli
# 1) vercel login
# 2) Import GitHub repo maruf-hasan7081/Portfolio (root = repo root, Next.js auto-detected)
# 3) After Render API is live, set env NEXT_PUBLIC_API_URL and add that origin to Render DJANGO_CSRF_TRUSTED_ORIGINS

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

if (-not (Get-Command npx -ErrorAction SilentlyContinue)) {
  Write-Host "Install Node.js first."
  exit 1
}

$api = $env:NEXT_PUBLIC_API_URL
if (-not $api) {
  Write-Host "Set NEXT_PUBLIC_API_URL to your Render URL, e.g.:"
  Write-Host '  $env:NEXT_PUBLIC_API_URL = "https://portfolio-api-xxxx.onrender.com"'
  Write-Host "Then run this script again, or set the same variable in Vercel → Project → Settings → Environment Variables."
}

npx vercel@latest login
if ($api) {
  npx vercel@latest env add NEXT_PUBLIC_API_URL production
}
npx vercel@latest --prod
Write-Host "Add your Vercel production URL to Render: DJANGO_CSRF_TRUSTED_ORIGINS (if you use admin from that domain)."