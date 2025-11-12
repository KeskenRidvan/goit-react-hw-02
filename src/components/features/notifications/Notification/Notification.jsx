import css from "./Notification.module.css";

const Notification = () => {
  const { noFeedbackYet } = css;

  return <p className={noFeedbackYet}>No feedback yet</p>;
};

export default Notification;
