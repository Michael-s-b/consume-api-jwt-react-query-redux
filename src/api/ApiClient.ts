import axiosInstance from "./axiosInstanceConfig";

export type LogInData = {
	id: number;
	username: string;
	email: string;
	firstName: string;
	lastName: string;
	gender: string;
	image: string;
	accessToken: string;
	refreshToken: string;
};
export type LogInParameters = {
	username: string;
	password: string;
};
export type GetMeData = {
	id: number;
	firstName: string;
	lastName: string;
	maidenName: string;
	age: number;
	gender: string;
	email: string;
	phone: string;
	username: string;
	password: string;
	birthDate: string;
	image: string;
	bloodGroup: string;
	height: number;
	weight: number;
	eyeColor: string;
	hair: {
		color: string;
		type: string;
	};
	ip: string;
	address: {
		address: string;
		city: string;
		state: string;
		stateCode: string;
		postalCode: string;
		coordinates: {
			lat: number;
			lng: number;
		};
		country: string;
	};
	macAddress: string;
	university: string;
	bank: {
		cardExpire: string;
		cardNumber: string;
		cardType: string;
		currency: string;
		iban: string;
	};
	company: {
		department: string;
		name: string;
		title: string;
		address: {
			address: string;
			city: string;
			state: string;
			stateCode: string;
			postalCode: string;
			coordinates: {
				lat: number;
				lng: number;
			};
			country: string;
		};
	};
	ein: string;
	ssn: string;
	userAgent: string;
	crypto: {
		coin: string;
		wallet: string;
		network: string;
	};
	role: string;
};
export type RefreshTokenData = {
	accessToken: string;
	refreshToken: string;
};
class ApiClient {
	//login user and get tokens
	static async logIn(parameters: LogInParameters): Promise<LogInData> {
		const response = await axiosInstance.post("/auth/login", { ...parameters, expiresInMins: 2 });
		return response.data;
	}
	//get current auth user
	static async getMe(): Promise<GetMeData> {
		const response = await axiosInstance.get("/auth/me");
		return response.data;
	}
	//refresh auth session
	static async refreshToken(): Promise<RefreshTokenData> {
		const response = await axiosInstance.post("/auth/refresh");
		return response.data;
	}
}

export default ApiClient;
