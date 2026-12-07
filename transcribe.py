import io
import sys

from faster_whisper import WhisperModel


def main():
    model = WhisperModel(sys.argv[1], device="cpu", compute_type="int8", cpu_threads=2,
                         local_files_only=True)
    audio = io.BytesIO(sys.stdin.buffer.read())
    segments, _ = model.transcribe(audio, language="en", beam_size=2,
                                   vad_filter=True, condition_on_previous_text=False)
    sys.stdout.buffer.write(" ".join(segment.text.strip() for segment in segments).encode("utf-8"))


if __name__ == "__main__":
    main()
