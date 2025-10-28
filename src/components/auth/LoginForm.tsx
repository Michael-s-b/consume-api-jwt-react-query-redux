import { useForm, type SubmitHandler } from "react-hook-form";
import { useAppDispatch } from "../../store/hooks";
import useLogIn from "../../api/hooks/useLogIn";
import { setCredentials } from "../../store/authSlice";

type FormInputs = {
	password: string;
	username: string;
};

const LoginForm = () => {
	const dispatcher = useAppDispatch();
	const logIn = useLogIn();
	const { handleSubmit, register } = useForm<FormInputs>();
	const onSubmit: SubmitHandler<FormInputs> = (data) => {
		logIn.mutateAsync(data, { onSuccess: (data) => dispatcher(setCredentials(data)) });
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<label htmlFor="username">Username</label>
			<input {...register("username", { required: true })} name="username" id="username"></input>
			<br />
			<br />
			<label htmlFor="password">password</label>
			<input {...register("password", { required: true })} type="password" name="password" id="password"></input>
			<br />
			<br />
			<button type="submit">Login</button>
		</form>
	);
};
export default LoginForm;

//TODO ao enviar, fazer mutation na api e ao retornar responsa valida setar token no redux
