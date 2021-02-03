import * as React from "react";

function ArrowLeftIcon(props) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 12 22" cursor="pointer" fill="none" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.61 21.597c.52-.536.52-1.408 0-1.944L3.22 11l8.39-8.653c.52-.536.52-1.408 0-1.944a1.305 1.305 0 00-1.886 0L.39 10.028a1.404 1.404 0 000 1.944l9.333 9.625c.26.268.602.403.943.403.342 0 .682-.135.943-.403z"
        fill="#9B9B9B"
      />
    </svg>
  );
}

const MemoArrowLeftIcon = React.memo(ArrowLeftIcon);
export default MemoArrowLeftIcon;
