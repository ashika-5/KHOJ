type Props = {
  loading: boolean;
};

const SignInButton = ({ loading }: Props) => {
  return (
    <button
      type="submit"
      disabled={loading}
      className="h-11 w-full rounded-lg bg-violet-600 text-sm font-medium text-white transition-all duration-200 hover:bg-violet-700 disabled:opacity-50"
    >
      {loading ? "Registering..." : "Register"}
    </button>
  );
};

export default SignInButton;
