$ErrorActionPreference = 'Stop'
Push-Location -LiteralPath $PSScriptRoot
try {
    if (-not (Test-Path -LiteralPath '.englit/venv/Scripts/python.exe')) {
        py -3.12 -m venv .englit/venv
        if ($LASTEXITCODE) { throw 'Could not create the Python environment.' }
    }
    $python = './.englit/venv/Scripts/python.exe'
    & $python -m pip install 'faster-whisper==1.2.1' 'av==16.0.1'
    if ($LASTEXITCODE) { throw 'Could not install faster-whisper.' }
    & $python -c "from huggingface_hub import snapshot_download; snapshot_download('Systran/faster-whisper-base', local_dir='.englit/whisper-base', allow_patterns=['config.json','model.bin','tokenizer.json','vocabulary.txt','preprocessor_config.json'])"
    if ($LASTEXITCODE) { throw 'Could not download the Whisper model.' }
    $ollama = (Get-Command ollama -ErrorAction SilentlyContinue).Source
    if (-not $ollama) { $ollama = Join-Path $env:LOCALAPPDATA 'Programs/Ollama/ollama.exe' }
    if (-not (Test-Path -LiteralPath $ollama)) { throw 'Install Ollama and start it before pulling the tutor model.' }
    $env:OLLAMA_HOST = '127.0.0.1:11435'
    & $ollama pull qwen2.5:3b
    if ($LASTEXITCODE) { throw 'Could not download the tutor model.' }
} finally {
    Pop-Location
}
