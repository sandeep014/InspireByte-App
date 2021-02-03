import * as React from "react";

function ArrowDownIcon(props) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 22 12" fill="none" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M.403.39a1.406 1.406 0 011.944 0L11 8.78 19.653.39a1.406 1.406 0 011.944 0c.537.52.537 1.365 0 1.886l-9.625 9.333a1.404 1.404 0 01-1.944 0L.403 2.276A1.313 1.313 0 010 1.333C0 .991.135.651.403.39z"
        fill="#9B9B9B"
      />
    </svg>
  );
}

const MemoArrowDownIcon = React.memo(ArrowDownIcon);
export default MemoArrowDownIcon;
