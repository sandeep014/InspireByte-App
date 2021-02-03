import * as React from "react";

function LongArrowUpIcon(props) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 28 35" fill="none" {...props}>
      <path
        opacity={0.5}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.987 15.238l9.263-9.263V33.25a1.75 1.75 0 003.5 0V5.975l9.262 9.263c.683.682 1.79.682 2.475 0a1.748 1.748 0 000-2.475L15.237.513a1.75 1.75 0 00-2.474-.001L.513 12.763a1.745 1.745 0 000 2.475c.682.682 1.79.682 2.474 0z"
        fill="#fff"
      />
    </svg>
  );
}

const MemoLongArrowUpIcon = React.memo(LongArrowUpIcon);
export default MemoLongArrowUpIcon;
