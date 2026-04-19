function MessageAlert({ message }) {
  if (!message) return null;

  return <div className="page-alert">{message}</div>;
}

export default MessageAlert;