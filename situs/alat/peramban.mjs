import puppeteer from "puppeteer-core";
import { existsSync, readFileSync } from "node:fs";
export const ALAMAT = process.env.ALAMAT || "http://localhost:4321";
const calon = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"];
export const buka = () => puppeteer.launch({ executablePath: calon.find((c) => c && existsSync(c)), headless: true });
export const daftar = [...readFileSync(new URL("../src/data/template.ts", import.meta.url), "utf8").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
