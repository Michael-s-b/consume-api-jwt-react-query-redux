import useGetMe from "../../api/hooks/useGetMe";
import { resetCredentials } from "../../store/authSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

const UserProfile = () => {
	const userId = useAppSelector((state) => state.auth.id);
	const dispatcher = useAppDispatch();
	const data = useGetMe(userId!);
	return (
		<div>
			<h1>Autenticado</h1>
			<h2>User Info</h2>
			<p>{JSON.stringify(data.data)}</p>
			<button onClick={() => dispatcher(resetCredentials())}>LogOut</button>
		</div>
	);
};
export default UserProfile;
