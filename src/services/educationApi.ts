import { createApi } from "@reduxjs/toolkit/query/react";
import {
  assignChaptersToUnits,
  filterCurrentYearBooks,
} from "../handlers";
import { getDataAndHandleBreadCrumb } from "../hooks/useBreadCrumbV2";
import { axiosBaseQuery } from "../utils/axiosBaseQuery";

export const educationApi = createApi({
  reducerPath: "educationApi",
  baseQuery: axiosBaseQuery({ baseUrl: "" }),
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => ({ url: "/api/books/categories", method: "get" }),
    }),

    getStages: builder.query({
      query: (categoryId) => ({
        url: `/api/books/stages?category=${categoryId}`,
        method: "get",
      }),
    }),

  getLevels: builder.query({
  async queryFn(stageId) {
    try {
      const res = await getDataAndHandleBreadCrumb({
        url: `/api/books/levels?stage=${stageId}`,
        getPath: false,
      });
      return { data: res.data };
    } catch (error) {
      return {
        error: {
          status: error.response?.status,
          data: error.response?.data || error.message,
        },
      };
    }
  },
}),


 getSubLevels: builder.query({
  async queryFn(levelId) {
    if (!levelId) {
      return { error: { status: 400, data: "levelId is required" } };
    }
    try {
      const res = await getDataAndHandleBreadCrumb({
        url: `/api/books/levels?parent=${levelId}`,
        getPath: false,
      });
      return { data: res.data };
    } catch (error) {
      return {
        error: {
          status: error.response?.status,
          data: error.response?.data || error.message,
        },
      };
    }
  },
}),



    getSemesters: builder.query({
      query: (levelId) => ({
        url: `/api/books/semesters?level=${levelId}`,
        method: "get",
      }),
    }),

   getSubjects: builder.query({
  async queryFn(semesterId) {
    try {
      const res = await getDataAndHandleBreadCrumb({
        url: `/api/books/subjects?semester=${semesterId}`,
        getPath: false,
      });
      return { data: filterCurrentYearBooks(res.data) };
    } catch (error) {
      return {
        error: {
          status: error.response?.status,
          data: error.response?.data || error.message,
        },
      };
    }
  },
}),



   getUnits: builder.query({
  async queryFn({ subjectId }) {
    try {
      const res = await getDataAndHandleBreadCrumb({
        url: `/api/books/units?subject=${subjectId}`,
        getPath: false,
      });
      return { data: assignChaptersToUnits(res.data) };
    } catch (error) {
      return {
        error: {
          status: error.response?.status,
          data: error.response?.data || error.message,
        },
      };
    }
  },
}),


    getLessons: builder.query({
      query: (parentId) => ({
        url: `/api/books/lessons?parent=${parentId}`,
        method: "get",
      }),
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetStagesQuery,
  useGetLevelsQuery,
  useGetSubLevelsQuery,
  useGetSemestersQuery,
  useLazyGetUnitsQuery,
  useLazyGetSemestersQuery,
  useLazyGetSubjectsQuery,
  useLazyGetLevelsQuery,
  useLazyGetStagesQuery,
  useGetSubjectsQuery,
  useGetUnitsQuery,
  useGetLessonsQuery,
} = educationApi;