param([Parameter(Mandatory)][System.Net.IPAddress]$LanIp)
$ErrorActionPreference = 'Stop'
$gitRoot = Split-Path (Split-Path (Get-Command git).Source)
$openssl = Join-Path $gitRoot 'usr/bin/openssl.exe'
if (-not (Test-Path -LiteralPath $openssl)) { $openssl = (Get-Command openssl).Source }
$directory = Join-Path $PSScriptRoot '.englit'
New-Item -ItemType Directory -Path $directory -Force | Out-Null
Push-Location -LiteralPath $directory
function Invoke-TlsTool {
    & $openssl @args
    if ($LASTEXITCODE -ne 0) { throw 'Không tạo được chứng chỉ Englit.' }
}
try {
    if ((Test-Path ca.pem) -or (Test-Path server-key.pem)) {
        throw 'Thư mục .englit đã có chứng chỉ. Hãy giữ bản sao trước khi tạo chứng chỉ mới.'
    }
    Invoke-TlsTool req -x509 -newkey rsa:2048 -nodes -days 365 -keyout ca-key.pem -out ca.pem -subj '/CN=Englit LAN Root' -addext 'basicConstraints=critical,CA:TRUE,pathlen:0' -addext 'keyUsage=critical,keyCertSign,cRLSign'
    Invoke-TlsTool req -new -newkey rsa:2048 -nodes -keyout server-key.pem -out server.csr -subj '/CN=Englit LAN' -addext "subjectAltName=DNS:localhost,IP:127.0.0.1,IP:$LanIp" -addext 'extendedKeyUsage=serverAuth' -addext 'basicConstraints=critical,CA:FALSE'
    Invoke-TlsTool x509 -req -in server.csr -CA ca.pem -CAkey ca-key.pem -CAcreateserial -days 365 -copy_extensions copy -out server.pem
    Invoke-TlsTool x509 -in ca.pem -outform der -out Englit-LAN-Root.cer
    Remove-Item -LiteralPath (Join-Path $directory 'ca-key.pem')
    Write-Output "Chứng chỉ tin cậy cần cài: $directory\Englit-LAN-Root.cer"
} finally {
    Pop-Location
}
