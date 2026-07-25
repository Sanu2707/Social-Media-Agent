import { useState } from "react";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button
      onClick={copyText}
      className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
    >
      {copied ? "✅ Copied" : "📋 Copy"}
    </button>
  );
}

export default CopyButton;