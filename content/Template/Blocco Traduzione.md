<%*
const sel = tp.file.selection();
if (sel && sel.trim().length > 0) {
  const lead = (sel.match(/^(?:\r?\n)+/) || [""])[0];
  const trail = (sel.match(/(?:\r?\n)+$/) || [""])[0];
  const body = sel.slice(lead.length, sel.length - trail.length);
  const lines = body.split(/\r?\n/).map(line => (line.trim() === "" ? ">" : `> ${line}`));
  tR += `${lead}>[!quote]- Traduzione\n${lines.join("\n")}${trail}`;
} else {
  tR += ">[!quote]- Traduzione\n> ";
}
-%>