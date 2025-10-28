import "./App.css";
import LoginForm from "./components/auth/LoginForm";
import UserProfile from "./components/profile/UserProfile";
import { useAppSelector } from "./store/hooks";

function App() {
	const authState = useAppSelector((state) => state.auth.accessToken);
	return <div>{authState ? <UserProfile /> : <LoginForm />}</div>;
}

export default App;
