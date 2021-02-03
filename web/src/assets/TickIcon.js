import * as React from "react";

function TickIcon(props) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 11" fill="none" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.862.78l-.666-.646a.481.481 0 00-.667 0L5.933 8.48a.481.481 0 01-.666 0L1.47 4.794a.481.481 0 00-.666 0l-.667.647a.448.448 0 000 .647l4.784 4.644a.963.963 0 001.332 0l9.608-9.304a.448.448 0 000-.647z"
      />
    </svg>
  );
}

const MemoTickIcon = React.memo(TickIcon);
export default MemoTickIcon;
