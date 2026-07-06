export async function fetchPageContent(url: string) {
  try {
    const response = await fetch(
      `https://r.jina.ai/http://${url.replace(/^https?:\/\//, "")}`
    );

    if (!response.ok) {
      return "";
    }

    const text = await response.text();

    return text.slice(0, 12000);
  } catch (error) {
    console.error(error);
    return "";
  }
}