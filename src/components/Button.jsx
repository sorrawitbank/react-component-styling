// Start coding here

function Button({ variant = "primary", size = "large", label }) {
  const baseStyle = {
    border: "none",
    borderRadius: "4px",
    padding: "10px 40px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    color: "#ffffff",
  };

  const variantStyle =
    variant === "secondary"
      ? {
          backgroundColor: "#039be5",
        }
      : {
          backgroundColor: "#1565ff",
        };

  const sizeStyle =
    size === "large"
      ? {
          padding: "12px 60px",
        }
      : {};

  return (
    <button style={{ ...baseStyle, ...variantStyle, ...sizeStyle }}>
      {label}
    </button>
  );
}

export default Button;
