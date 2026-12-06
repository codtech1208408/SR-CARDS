$ErrorActionPreference = 'Stop'

$KeyPath = Join-Path $PSScriptRoot 'sr-cards-key.pem'
$Ec2User = 'ubuntu'
$Ec2Host = '13.233.194.97'

if (-not (Test-Path $KeyPath)) {
  Write-Error "Missing private key at $KeyPath"
  exit 1
}

function Assert-Success {
  param([string]$StepName)
  if ($LASTEXITCODE -ne 0) {
    throw "$StepName failed with exit code $LASTEXITCODE"
  }
}

Write-Host '1/4 Pushing commits to GitHub (triggers Vercel deploy)...' -ForegroundColor Cyan
git push origin main
Assert-Success 'git push'

Write-Host '2/4 Building production dist/ bundle...' -ForegroundColor Cyan
npm run build
Assert-Success 'npm run build'

Write-Host '3/4 Uploading dist/ to AWS EC2...' -ForegroundColor Cyan
ssh -T -i $KeyPath -o BatchMode=yes -o ConnectTimeout=15 "$Ec2User@$Ec2Host" "mkdir -p /var/www/sr-cards && rm -rf /var/www/sr-cards/*"
Assert-Success 'EC2 cleanup'
scp -i $KeyPath -o BatchMode=yes -o ConnectTimeout=15 -r (Join-Path $PSScriptRoot 'dist\*') "${Ec2User}@${Ec2Host}:/var/www/sr-cards/"
Assert-Success 'SCP upload'

Write-Host '4/4 Fixing permissions and reloading Nginx on EC2...' -ForegroundColor Cyan
ssh -T -i $KeyPath -o BatchMode=yes -o ConnectTimeout=15 "$Ec2User@$Ec2Host" "sudo find /var/www/sr-cards -type d -exec chmod 755 {} + && sudo find /var/www/sr-cards -type f -exec chmod 644 {} + && sudo nginx -t && sudo systemctl reload nginx && exit 0"
Assert-Success 'Nginx reload'

Write-Host 'Done! Both Vercel and AWS EC2 (http://13.233.194.97/) are updated.' -ForegroundColor Green
