// @ts-check
import { defineConfig } from "astro/config";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const [owner = "fatiimahoseini", repo = "azhand-group"] = (
  process.env.GITHUB_REPOSITORY ?? "fatiimahoseini/azhand-group"
).split("/");
const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || `https://${owner}.github.io`,
  base:
    process.env.BASE_PATH ??
    (isGitHubActions && !isUserSite ? `/${repo}` : "/"),
});
