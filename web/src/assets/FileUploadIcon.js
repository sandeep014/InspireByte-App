import * as React from "react";

function FileUploadIcon(props) {
  return (
    <svg viewBox="0 0 30 30" fill="none" {...props}>
      <path
        d="M16.096.455a1.552 1.552 0 00-2.194 0L8.05 6.306a1.552 1.552 0 002.194 2.195l3.203-3.203V22.24a1.552 1.552 0 003.103 0V5.298L19.753 8.5a1.552 1.552 0 002.195-2.195L16.096.455z"
        fill="#04A7F4"
      />
      <path
        d="M28.448 13.448A1.552 1.552 0 0026.897 15v11.896H3.103V15A1.552 1.552 0 000 15v12.414A2.586 2.586 0 002.586 30h24.828A2.586 2.586 0 0030 27.414V15a1.552 1.552 0 00-1.552-1.552z"
        fill="#04A7F4"
      />
    </svg>
  );
}

const MemoFileUploadIcon = React.memo(FileUploadIcon);
export default MemoFileUploadIcon;
