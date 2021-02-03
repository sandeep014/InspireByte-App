import * as React from "react";

function CirclePlusIcon(props) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" {...props}>
      <path
        d="M8 0C3.589 0 0 3.589 0 8c0 4.412 3.589 8 8 8 4.412 0 8-3.59 8-8s-3.588-8-8-8zm0 14.76A6.769 6.769 0 011.24 8 6.769 6.769 0 018 1.24 6.769 6.769 0 0114.76 8 6.768 6.768 0 018 14.76z"
        fill="#04A7F4"
      />
      <path
        d="M11.1 7.324H8.62V4.846a.62.62 0 10-1.24 0v2.478H4.904a.62.62 0 100 1.24h2.479v2.479a.62.62 0 101.239 0v-2.48H11.1a.62.62 0 100-1.239z"
        fill="#04A7F4"
      />
    </svg>
  );
}

const MemoCirclePlusIcon = React.memo(CirclePlusIcon);
export default MemoCirclePlusIcon;
