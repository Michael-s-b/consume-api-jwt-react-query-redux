import { useQuery } from "@tanstack/react-query";
import ApiClient from "../ApiClient";

const useGetMe = (id: number) => {
	const query = useQuery({ queryFn: () => ApiClient.getMe(), queryKey: ["id", id] });
	return query;
};
export default useGetMe;
