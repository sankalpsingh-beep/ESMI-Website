import "../../styles/ai-image-disclosure.css";

function AIGeneratedNote({ overlay = false, className = "" }) {
  const classes = [
    "ai-image-disclosure",
    overlay && "ai-image-disclosure--overlay",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <small className={classes}>
      AI-generated image for illustration only.
    </small>
  );
}

export default AIGeneratedNote;
