export async function transcribeVoice(audioBlob: Blob): Promise<string> {
  const formData = new FormData();
  formData.append("audio", audioBlob, "voice.webm");

  const res = await fetch("/api/voice-to-text", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Voice transcription failed");
  }

  const data = await res.json();
  return data.transcript;
}