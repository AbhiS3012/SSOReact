import ReCAPTCHA from "react-google-recaptcha";

const ReCaptcha = ({ siteKey, onChange }) => {
  return <ReCAPTCHA sitekey={siteKey} onChange={onChange} />;
};

export default ReCaptcha;
