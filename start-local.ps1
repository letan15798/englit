$ErrorActionPreference = 'Stop'
$env:ENGLIT_PORT = '4443'
$env:ENGLIT_OLLAMA_PORT = '11435'
Push-Location -LiteralPath $PSScriptRoot
try {
    node server.mjs --lan --https
    if ($LASTEXITCODE) { exit $LASTEXITCODE }
} finally {
    Pop-Location
}
