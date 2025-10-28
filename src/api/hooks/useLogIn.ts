import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import ApiClient, { type LogInData, type LogInParameters } from "../ApiClient";
import type { AxiosError } from "axios";

const useLogIn = (options?: UseMutationOptions<LogInData, AxiosError, LogInParameters>) => {
	const mutation = useMutation({
		mutationFn: (parameters) => ApiClient.logIn(parameters),
		...options,
	});
	return mutation;
};
export default useLogIn;
