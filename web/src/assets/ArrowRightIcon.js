import * as React from "react";

function ArrowRightIcon(props) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 9 14" cursor="pointer"  {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1.707.257a1.102 1.102 0 00-1.414 0 .8.8 0 000 1.237L6.586 7 .293 12.506a.799.799 0 000 1.238c.196.17.451.256.708.256.255 0 .51-.086.706-.256l7-6.125a.8.8 0 000-1.238l-7-6.124z"
      />
    </svg>
  );
}

const MemoArrowRightIcon = React.memo(ArrowRightIcon);
export default MemoArrowRightIcon;
