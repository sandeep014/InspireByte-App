import * as React from "react";

function FileDownloadIcon(props) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" {...props}>
      <path
        d="M9.268 15.56a1.035 1.035 0 001.463 0l3.901-3.902a1.034 1.034 0 10-1.463-1.463l-2.135 2.135V1.034a1.035 1.035 0 00-2.07 0V12.33L6.83 10.195a1.034 1.034 0 00-1.463 1.463l3.902 3.901z"
        fill="#04A7F4"
      />
      <path
        d="M18.965 8.966A1.035 1.035 0 0017.931 10v7.931H2.069V10A1.034 1.034 0 100 10v8.276A1.724 1.724 0 001.724 20h16.552A1.724 1.724 0 0020 18.276V10a1.035 1.035 0 00-1.035-1.034z"
        fill="#04A7F4"
      />
    </svg>
  );
}

const MemoFileDownloadIcon = React.memo(FileDownloadIcon);
export default MemoFileDownloadIcon;
