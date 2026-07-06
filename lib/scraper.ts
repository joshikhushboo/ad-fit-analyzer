import * as cheerio from "cheerio";

export async function scrapeWebsite(url: string) {
  try {
    const response = await fetch(url);

    const html = await response.text();

    const $ = cheerio.load(html);

    $("script").remove();
    $("style").remove();
    $("noscript").remove();

    const text = $("body").text();

    return text.replace(/\s+/g, " ").trim();
  } catch (error) {
    console.error(error);

    return "";
  }
}