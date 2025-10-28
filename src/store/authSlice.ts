import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type AuthSliceType = {
	id: number | null;
	accessToken: string | null;
	refreshToken: string | null;
};

const initialState: AuthSliceType = {
	accessToken: null,
	id: null,
	refreshToken: null,
};

// payload type (pode ser Partial<AuthSliceType> se quiser atualizar campos parciais)
type SetCredentialsPayload = AuthSliceType;

// reducers definidos separadamente e tipados

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setCredentials: (state, action: PayloadAction<SetCredentialsPayload>) => {
			// mutação segura via Immer — atualiza campos individuais
			state.id = action.payload.id;
			state.accessToken = action.payload.accessToken;
			state.refreshToken = action.payload.refreshToken;
		},
		resetCredentials: () => {
			return initialState;
		},
	},
});
const authReducer = authSlice.reducer;
export const { resetCredentials, setCredentials } = authSlice.actions;
export default authReducer;
