# Creates the GitHub repo and pushes the current branch once the PAT file exists.
# Never echoes or stores the token. Delete the PAT file and revoke the token afterwards.
param(
  [string]$RepoName = 'eran-helbitz-portfolio',
  [ValidateSet('public', 'private')][string]$Visibility = 'public',
  [string]$TokenPath = (Join-Path $env:USERPROFILE '.config\github-pat.txt')
)

$ErrorActionPreference = 'Stop'

if (-not (Test-Path $TokenPath)) {
  throw "Missing PAT at $TokenPath. Create a classic PAT with repo + workflow scopes."
}

$token = (Get-Content -Raw $TokenPath).Trim()
if ($token.Length -lt 20) { throw 'PAT file is empty or too short.' }

$headers = @{
  Authorization        = "Bearer $token"
  Accept               = 'application/vnd.github+json'
  'X-GitHub-Api-Version' = '2022-11-28'
  'User-Agent'         = 'portfolio-publish'
}

$user = Invoke-RestMethod 'https://api.github.com/user' -Headers $headers
$login = $user.login
$remote = "https://github.com/$login/$RepoName.git"

# Create the repo if it does not exist yet.
$exists = $true
try { Invoke-RestMethod "https://api.github.com/repos/$login/$RepoName" -Headers $headers | Out-Null } catch { $exists = $false }

if (-not $exists) {
  $json = @{
    name        = $RepoName
    private     = ($Visibility -eq 'private')
    description = 'Eran Helbitz developer portfolio'
    auto_init   = $false
  } | ConvertTo-Json -Compress

  # curl + a UTF-8 (no BOM) temp file avoids PowerShell 5.1 JSON encoding quirks.
  $tmp = Join-Path ([IO.Path]::GetTempPath()) ('gh-repo-' + [guid]::NewGuid().ToString() + '.json')
  try {
    [IO.File]::WriteAllText($tmp, $json, (New-Object System.Text.UTF8Encoding($false)))
    $resp = curl.exe -sS -w "`n%{http_code}" `
      -H "Authorization: Bearer $token" `
      -H "Accept: application/vnd.github+json" `
      -H "X-GitHub-Api-Version: 2022-11-28" `
      -H "User-Agent: portfolio-publish" `
      -H "Content-Type: application/json" `
      --data-binary "@$tmp" "https://api.github.com/user/repos"
  } finally {
    Remove-Item $tmp -ErrorAction SilentlyContinue
  }

  $lines = @($resp -split "`n")
  $status = $lines[-1].Trim()
  if ($status -notin @('200', '201')) { throw "Repo create failed ($status): $($lines[0])" }
  Write-Host "Created $Visibility repo: https://github.com/$login/$RepoName"
} else {
  Write-Host "Repo already exists: https://github.com/$login/$RepoName"
}

# Authenticate the push inline: no token ends up in .git/config or remote URLs.
git remote remove origin 2>$null
git remote add origin $remote
$b64 = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("x-access-token:$token"))
git -c "http.extraHeader=Authorization: Basic $b64" push -u origin main
if ($LASTEXITCODE -ne 0) { throw 'git push failed (check token scopes: repo + workflow).' }

Write-Host "Done: https://github.com/$login/$RepoName"
