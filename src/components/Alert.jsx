// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { AlertCircle, AlertTriangle, CheckCircle, Frown } from "lucide-react";

const baseStyle = css`
  font-family: Sarabun;
  font-weight: 900;
  font-style: Bold;
  font-size: 20px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0px;
  padding: 25px 25px;
  border-radius: 10px;
  color: #444444;
  display: flex;
  align-items: center;
  gap: 16px;
  width: 600px;
  text-align: start;
`;

const styles = {
  error: {
    icon: <Frown color="#ED5050" />,
    css: [
      baseStyle,
      css`
        background: #f9c8c8;
      `,
    ],
  },
  warning: {
    icon: <AlertTriangle color="#EA712D" />,
    css: [
      baseStyle,
      css`
        background: #f9d9c8;
      `,
    ],
  },
  info: {
    icon: <AlertCircle color="#F29811" />,
    css: [
      baseStyle,
      css`
        background: #f9ebc8;
      `,
    ],
  },
  success: {
    icon: <CheckCircle color="#14944F" />,
    css: [
      baseStyle,
      css`
        background: #cef7cd;
      `,
    ],
  },
};

function Alert(props) {
  return (
    <div css={styles[props.style].css}>
      <span>{styles[props.style].icon}</span>
      <p
        style={{
          flex: 1,
          margin: 0,
          overflowWrap: "anywhere",
        }}
      >
        {props.label}
      </p>
    </div>
  );
}

export default Alert;
