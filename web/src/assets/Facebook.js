import * as React from "react";

function Facebook(props) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 7 14" fill="none" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.617 2.476a4.531 4.531 0 00-1.224-.186c-.497 0-1.568.316-1.568.93v1.471H6.37v2.477H3.825V14H1.262V7.168H0V4.69h1.262V3.444c0-1.88.88-3.444 3.003-3.444C4.992 0 6.292.037 7 .28l-.383 2.196z"
        fill="#9B9B9B"
      />
    </svg>
  );
}

const MemoFacebook = React.memo(Facebook);
export default MemoFacebook;
