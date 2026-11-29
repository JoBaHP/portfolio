/** A bullet from data/profile.js: either plain text or { label, text } rendered as "Label: text". */
export default function Highlight({ item }) {
  if (typeof item === "string") return item;
  return (
    <>
      <strong className="font-semibold text-gray-800 dark:text-gray-100">{item.label}:</strong> {item.text}
    </>
  );
}

export const highlightKey = (item) => (typeof item === "string" ? item : `${item.label}-${item.text}`);
