// Start coding here

function Alert({ variant = "error", message }) {
  const baseStyle = {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "16px 24px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 600,
    color: "#333333",
    maxWidth: "600px",
    margin: "16px auto",
  };

  const variantStyleMap = {
    error: {
      backgroundColor: "#ffe0e0",
      color: "#b71c1c",
    },
    warning: {
      backgroundColor: "#ffe7cc",
      color: "#e65100",
    },
    info: {
      backgroundColor: "#ffefc2",
      color: "#8d6e00",
    },
    success: {
      backgroundColor: "#d9ffd9",
      color: "#1b5e20",
    },
  };

  const emojiMap = {
    error: "☹️",
    warning: "⚠️",
    info: "ℹ️",
    success: "✔️",
  };

  const currentStyle = variantStyleMap[variant] || variantStyleMap.error;
  const icon = emojiMap[variant] || emojiMap.error;

  const iconStyle = {
    fontSize: "18px",
  };

  return (
    <div style={{ ...baseStyle, ...currentStyle }}>
      <span style={iconStyle}>{icon}</span>
      <span>{message}</span>
    </div>
  );
}

export default Alert;
