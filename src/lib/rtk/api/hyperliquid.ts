import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryApi } from ".";

// export services
export const HyperliquidServiceApi = createApi({
    reducerPath: 'hyperliquid',
    baseQuery: baseQueryApi,
    tagTypes: ['hyperliquidService'],
    endpoints: (builder) => ({
        // Define your endpoints here
    })
});

// export endpoints
export const {} = HyperliquidServiceApi;