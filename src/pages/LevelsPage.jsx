import React from "react";
import { FaBookOpen } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useBreadCrumbV2 } from "../hooks/useBreadCrumbV2";
import BreadcrumbV2 from "../components/BreadcrumbV2";
import {  useGetLevelsQuery, useLazyGetSemestersQuery } from "../services/educationApi";

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const LevelsPage = () => {
  const query = useQuery();
  const stageId = query.get("stageId");

  React.useEffect(() => {
    console.log("stageId from query:", stageId);
  }, [stageId]);
  const { path: breadCrumbPath, navigateAndPushState } = useBreadCrumbV2();

   const {
    data: levels = [],
    isLoading,
    isError,
   } = useGetLevelsQuery(stageId, {
    skip: !stageId,
  });

  // طلب البيانات الخاصة بالترم عند الضغط على مستوى معين
  const [triggerGetSemesters] = useLazyGetSemestersQuery();

  const handleLevelClick = async (level) => {
    const breadcrumb = [
      {
        label: level.title,
        id: level._id,
      },
    ];

    if (level.subLevels && level.subLevels.length > 0) {
      navigateAndPushState(`/subLevels?levelId=${level._id}`, breadcrumb);
    } else {
      const result = await triggerGetSemesters(level._id).unwrap();
      if (Array.isArray(result) && result.length === 1) {
        navigateAndPushState(
          `/subjects?semesterId=${result[0]._id}`,
          breadcrumb
        );
      }
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100">
      {/* Breadcrumb */}
      <BreadcrumbV2
        data={breadCrumbPath}
        nextPageTitle="المواد الدراسية والمراحل الفرعية"
      />

      <div className="flex flex-col items-center p-12">
        <h1 className="text-3xl font-bold mb-8">الصفوف الدراسية</h1>

        {/* حالة التحميل */}
        {isLoading && (
          <div className="text-gray-600 text-lg py-8">
            جاري تحميل الصفوف الدراسية...
          </div>
        )}

        {/* حالة الخطأ */}
        {isError && (
          <div className="text-red-500 text-lg py-8">
            حدث خطأ أثناء تحميل الصفوف.
          </div>
        )}

        {/* عرض البيانات */}
        {!isLoading && levels.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {levels.map((level) => (
              <div
                key={level._id}
                onClick={() => handleLevelClick(level)}
                className="cursor-pointer bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center hover:bg-[#0093e9] hover:text-white transition"
              >
                <div className="mb-4">
                  <FaBookOpen size={80} />
                </div>
                <div className="text-xl font-semibold text-center">
                  {level.title}
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && levels.length === 0 && (
          <div className="text-gray-600 py-6">لا توجد صفوف متاحة حاليًا.</div>
        )}
      </div>
    </div>
  );
};

export default LevelsPage;
