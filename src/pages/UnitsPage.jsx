import { useEffect } from "react";
import { FaChevronDown, FaDownload } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useBreadCrumbV2 } from "../hooks/useBreadCrumbV2";
import BreadcrumbV2 from "../components/BreadcrumbV2";
import { baseURL } from "../Api/axiosRequest";

import {
  useLazyGetUnitsQuery,
  useLazyGetSemestersQuery,
  useLazyGetSubjectsQuery,
  useLazyGetLevelsQuery,
  useLazyGetStagesQuery,
} from "../services/educationApi";

const useQuery = () => new URLSearchParams(useLocation().search);

const UnitsPage = () => {
  const query = useQuery();
  const subjectId = query.get("subjectId");

  const { path: breadCrumbPath } = useBreadCrumbV2();

  const [triggerUnits, { data: units = [], isLoading: loadingUnits, error: errorUnits }] = useLazyGetUnitsQuery();
  const [triggerSemesters] = useLazyGetSemestersQuery();
  const [triggerSubjects] = useLazyGetSubjectsQuery();
  const [triggerLevels] = useLazyGetLevelsQuery();
  const [triggerStages] = useLazyGetStagesQuery();

  // تحميل الوحدات
  useEffect(() => {
    if (subjectId) {
      const state = window.history.state;
      triggerUnits({ subjectId, getPath: !state?.breadcrumbPath?.length });
    }
  }, [subjectId]);

  // تحميل القيم المرتبطة من أول وحدة بعد تحميل الوحدات
  useEffect(() => {
    if (units.length > 0) {
      const unit = units[0];
      const { semester, level, stage, category } = unit;

      if (semester) triggerSubjects(semester);
      if (level) triggerSemesters(level);
      if (stage) triggerLevels(stage);
      if (category) triggerStages(category);
    } else {
      // Backup: استخدام breadcrumb إذا ما فيش بيانات داخل الوحدات
      const currentSubject = breadCrumbPath.find((el) => el.type === "subject" && el._id === subjectId);
      const semesterId = currentSubject?.semester;
      const levelId = currentSubject?.level;
      const stageId = currentSubject?.stage;
      const categoryId = currentSubject?.category;

      if (semesterId) triggerSubjects(semesterId);
      if (levelId) triggerSemesters(levelId);
      if (stageId) triggerLevels(stageId);
      if (categoryId) triggerStages(categoryId);
    }
  }, [units]);

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 ">
      <BreadcrumbV2 data={breadCrumbPath} />

      <div className="flex flex-col items-center p-12">
        <h1 className="text-3xl font-bold mb-8">الوحدات الدراسية</h1>

        {loadingUnits && <p className="text-gray-500">جاري التحميل...</p>}
        {errorUnits && <p className="text-red-500">{errorUnits?.data || "حدث خطأ أثناء التحميل"}</p>}

        <div className="flex flex-col gap-3 w-full max-w-6xl">
          {units.map((unit, index) => (
            <div key={unit._id || index}>
              <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center hover:bg-[#0093e9] hover:text-white transition gap-3">
                <div className="text-lg font-semibold !text-right w-full flex items-center justify-between flex-wrap">
                  <div>{unit.title}</div>
                  <div className="flex gap-2 items-center flex-wrap">
                    {unit.isNew && (
                      <span className="bg-emerald-500 text-white text-sm font-semibold px-5 text-center py-0.5 rounded-full">
                        جديد
                      </span>
                    )}
                    <FaChevronDown className="rotate-180" />
                  </div>
                </div>

                <div className="w-full">
                  {unit.subjectBooks &&
                    unit.subjectBooks.map((book) =>
                      book.title.includes("غلاف ") ? null : (
                        <a
                          key={book.path}
                          href={
                            book?.path?.startsWith("http")
                              ? book.path
                              : (import.meta.env.DEV ? baseURL : "") + book.path
                          }
                          download={book?.title + ".pdf"}
                          className="mt-2 inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition"
                        >
                          <FaDownload />
                          <span className="text-sm">
                            {book.title.split("/")[1]?.trim() || book.title}
                          </span>
                        </a>
                      )
                    )}
                </div>
              </div>

              {unit.chapters?.length > 0 &&
                unit.chapters.map((chapter) => (
                  <div
                    key={chapter._id || index}
                    className="bg-gray-200 cursor-pointer shadow-md p-2 hover:bg-[#0093e9] hover:text-white transition text-right w-full flex items-center justify-between flex-wrap"
                  >
                    <div>{chapter.title}</div>
                    {chapter.isNew && (
                      <span className="bg-emerald-500 text-white text-sm font-semibold px-5 text-center py-0.5 rounded-full">
                        جديد
                      </span>
                    )}
                    {chapter.subjectBooks &&
                      chapter.subjectBooks.map((book) =>
                        book.title.includes("غلاف ") ? null : (
                          <a
                            key={book.path}
                            href={
                              book?.path?.startsWith("http")
                                ? book.path
                                : (import.meta.env.DEV ? baseURL : "") + book.path
                            }
                            download={book?.title + ".pdf"}
                            className="mt-2 inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition"
                          >
                            <FaDownload />
                            <span className="text-sm">
                              {book.title.split("/")[1]?.trim() || book.title}
                            </span>
                          </a>
                        )
                      )}
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UnitsPage;
