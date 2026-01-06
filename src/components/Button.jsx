// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const baseStyle = css`
  font-family: Sarabun;
  font-weight: 400;
  font-size: 16px;
  leading-trim: NONE;
  line-height: 18px;
  letter-spacing: 0%;
  color: #ffffff;
  border-radius: 4px;
  padding: 12px 48px;
  width: fit-content;
`;

const styles = {
  primary: [
    baseStyle,
    css`
      background: #074ee8;
    `,
  ],
  secondary: [
    baseStyle,
    css`
      background: #07a4e8;
    `,
  ],
  error: [
    baseStyle,
    css`
      background: #de5753;
    `,
  ],
  success: [
    baseStyle,
    css`
      background: #26b795;
    `,
  ],
};

function Button(props) {
  return <button css={styles[props.style]}>{props.label}</button>;
}

export default Button;
