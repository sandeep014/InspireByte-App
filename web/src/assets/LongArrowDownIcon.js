import * as React from "react";

function LongArrowDownIcon(props) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 28 35" fill="none" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M25.013 19.762l-9.263 9.263V1.75a1.75 1.75 0 00-3.5 0v27.275l-9.262-9.263a1.751 1.751 0 00-2.475 0 1.748 1.748 0 000 2.475l12.25 12.25a1.75 1.75 0 002.474.002l12.25-12.252a1.745 1.745 0 000-2.475 1.751 1.751 0 00-2.474 0z"
        fill="#fff"
      />
    </svg>
  );
}

const MemoLongArrowDownIcon = React.memo(LongArrowDownIcon);
export default MemoLongArrowDownIcon;
