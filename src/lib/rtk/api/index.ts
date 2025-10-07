import { fetchBaseQuery } from "@reduxjs/toolkit/query";

export const baseQueryApi = fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_API_URL}`,
    prepareHeaders: (headers, {getState}) => {
        return headers;
    }
})