import { createSlice } from "@reduxjs/toolkit";

interface CompanyState {
  name: string;
}

const initialState: CompanyState = {
  name: "Rikkei Academy",
};

const changeStateSlice = createSlice({
  name: "company",
  initialState,
  reducers: {
    changeCompany: (state) => {
      state.name = "RikkeiSoft";
    },
  },
});

export const { changeCompany } = changeStateSlice.actions;
export default changeStateSlice.reducer;
