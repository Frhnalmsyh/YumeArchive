import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getAnimeList, getAnimeDetail, getDefaultAnimeList } from "../service/animeApi";
import { Anime, AnimeListItem, PaginationInfo } from "../types/types";

interface AnimeState {
    list: AnimeListItem[];
    detail: Anime | null;
    loading: boolean;
    error: string | null;
    page: number;
    pagination: PaginationInfo | null;
}

const initialState: AnimeState = {
    list: [],
    detail: null,
    loading: false,
    error: null,
    page: 1,
    pagination: null,
};

export const fetchAnimeList = createAsyncThunk(
    "anime/fetchList",
    async ({ query, page = 1, signal }: { query: string; page?: number; signal?: AbortSignal }) => {
        const data = await getAnimeList(query, page, signal);
        return { items: data.data, pagination: data.pagination, page };
    }
);

export const fetchDefaultAnimeList = createAsyncThunk(
    "anime/fetchDefaultList",
    async ({ page = 1, signal }: { page?: number; signal?: AbortSignal }) => {
        const data = await getDefaultAnimeList(page, signal);
        return { items: data.data, pagination: data.pagination, page };
    }
);

export const fetchAnimeDetail = createAsyncThunk(
    "anime/fetchDetail",
    async ({ id, signal }: { id: number; signal?: AbortSignal }) => {
        const data = await getAnimeDetail(id, signal);
        return data.data;
    }
);

const animeSlice = createSlice({
    name: "anime",
    initialState,
    reducers: {
        setPage(state, action: PayloadAction<number>) {
            state.page = action.payload;
        },
        clearDetail(state) {
            state.detail = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAnimeList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAnimeList.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload.items;
                state.pagination = action.payload.pagination;
                state.page = action.payload.page;
            })
            .addCase(fetchAnimeList.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to fetch anime list";
            })
            .addCase(fetchDefaultAnimeList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchDefaultAnimeList.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload.items;
                state.pagination = action.payload.pagination;
                state.page = action.payload.page;
            })
            .addCase(fetchDefaultAnimeList.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to fetch anime list";
            })
            .addCase(fetchAnimeDetail.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.detail = null;
            })
            .addCase(fetchAnimeDetail.fulfilled, (state, action) => {
                state.loading = false;
                state.detail = action.payload;
            })
            .addCase(fetchAnimeDetail.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to fetch anime detail";
            });
    },
});

export const { setPage, clearDetail } = animeSlice.actions;
export default animeSlice.reducer;
