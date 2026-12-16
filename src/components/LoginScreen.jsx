import { OAuthScreen, GoogleSignInButton} from '@firebase-oss/ui-react';
export default function LoginScreen() {
    return (
        <div className="login-screen">
            <OAuthScreen>
                <GoogleSignInButton />
            </OAuthScreen>
        </div>
    );
}