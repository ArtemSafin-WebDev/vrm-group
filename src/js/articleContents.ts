export default function articleContents() {
  const article = document.querySelector(".article-detail");
  const contents = article?.querySelector<HTMLElement>(".article-detail__toc");
  const list = contents?.querySelector("ol");

  if (!article || !contents || !list) return;

  const headings = Array.from(
    article.querySelectorAll<HTMLHeadingElement>(".article-detail__text-content h2")
  ).filter((heading) => heading.textContent?.trim());

  if (headings.length < 2) return;

  headings.forEach((heading, index) => {
    if (!heading.id) {
      const baseId = `article-section-${index + 1}`;
      let id = baseId;
      let suffix = 2;
      while (document.getElementById(id)) id = `${baseId}-${suffix++}`;
      heading.id = id;
    }

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = heading.textContent?.trim() ?? "";
    item.append(link);
    list.append(item);
  });

  contents.hidden = false;
}
