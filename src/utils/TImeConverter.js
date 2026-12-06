export function TimeConverter(timeInSeconds) {
  const seconds = Number(timeInSeconds);

  if (!Number.isFinite(seconds) || seconds < 0) return "0s";

  if (seconds <= 60) {
    return `${seconds}s`;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}m ${remainingSeconds.toFixed()}s`;
}
