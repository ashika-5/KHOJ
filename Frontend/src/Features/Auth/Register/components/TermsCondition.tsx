interface Props {
  agreeTerms: boolean;
  setAgreeTerms: React.Dispatch<React.SetStateAction<boolean>>;
}

const TermsCondition = ({ agreeTerms, setAgreeTerms }: Props) => {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={agreeTerms}
        onChange={(e) => setAgreeTerms(e.target.checked)}
      />

      <span>I agree to the Terms & Conditions</span>
    </label>
  );
};

export default TermsCondition;
