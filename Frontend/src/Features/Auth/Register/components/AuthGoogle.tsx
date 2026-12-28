// import { FcGoogle } from "react-icons/fc";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";

const AuthGoogle = () => {
    const navigate = useNavigate();
  return (
    <div className="space-y-4">
      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />

        <span className="text-xs font-medium text-gray-400">
          OR CONTINUE WITH
        </span>

        <div className="h-px flex-1 bg-gray-200" />
      </div>

      {/* Google Button */}
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          console.log(credentialResponse);
            navigate("/user/profile"); 
        }}
        onError={() => {
          console.log("Login Failed");
        }}
      />

    </div>
  );
};

export default AuthGoogle;