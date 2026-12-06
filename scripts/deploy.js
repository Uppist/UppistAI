import path from "node:path";
import ghPages from "gh-pages";

const repo = "https://github.com/Uppist/UppistAI.git";
const cacheDirectory = ghPages.getCacheDir(repo).replace(/\\/g, "/");
const configuredEntryCount = Number(process.env.GIT_CONFIG_COUNT || 0);
const entryIndex =
  Number.isSafeInteger(configuredEntryCount) && configuredEntryCount >= 0
    ? configuredEntryCount
    : 0;

process.env[`GIT_CONFIG_KEY_${entryIndex}`] = "safe.directory";
process.env[`GIT_CONFIG_VALUE_${entryIndex}`] = cacheDirectory;
process.env.GIT_CONFIG_COUNT = String(entryIndex + 1);

ghPages.publish(path.resolve("dist"), { repo }, (error) => {
  if (error) {
    console.error(error);
    process.exitCode = 1;
    return;
  }

  console.log("Published");
});
