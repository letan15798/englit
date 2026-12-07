param([string]$VoiceName, [switch]$ListVoices, [switch]$Wave)
$ErrorActionPreference = 'Stop'
[Console]::InputEncoding = [System.Text.UTF8Encoding]::new($false)
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
Add-Type -AssemblyName System.Speech
$voice = [System.Speech.Synthesis.SpeechSynthesizer]::new()
try {
    if ($ListVoices) {
        $voices = @($voice.GetInstalledVoices() | Where-Object Enabled | ForEach-Object {
            @{name=$_.VoiceInfo.Name; language=$_.VoiceInfo.Culture.Name; gender=$_.VoiceInfo.Gender.ToString()}
        })
        ConvertTo-Json -InputObject @{engine=(Get-Process -Id $PID).Path; voices=$voices} -Compress
        return
    }
    $voice.SelectVoice($VoiceName)
    $samples = [Console]::In.ReadToEnd() | ConvertFrom-Json
    if ($Wave) {
        $stream = [System.IO.MemoryStream]::new()
        try {
            $voice.SetOutputToWaveStream($stream)
            $voice.Speak($samples.text)
            $voice.SetOutputToNull()
            $bytes = $stream.ToArray()
            [Console]::OpenStandardOutput().Write($bytes, 0, $bytes.Length)
        } finally { $stream.Dispose() }
        return
    }
    foreach ($sample in $samples) {
        $temporary = $sample.path + '.part'
        $voice.SetOutputToWaveFile($temporary)
        $voice.Speak($sample.text)
        $voice.SetOutputToNull()
        Move-Item -LiteralPath $temporary -Destination $sample.path -Force
    }
} finally {
    $voice.Dispose()
}
