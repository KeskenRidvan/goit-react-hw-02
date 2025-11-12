import css from "./Description.module.css";

const Description = () => {
  const { title, description } = css;

  return (
    <div>
      <h1 className={title}>Sip Happens Café</h1>
      <p className={description}>
        Please leave your feedback about our service by selecting one of the
        options below.
      </p>
    </div>
  );
};

export default Description;
