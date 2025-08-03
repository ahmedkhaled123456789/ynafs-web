import {
  useLazyGetSemestersQuery,
  useGetSubLevelsQuery,
} from "../services/educationApi";
import { FaBookOpen } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useBreadCrumbV2 } from "../hooks/useBreadCrumbV2";
import BreadcrumbV2 from "../components/BreadcrumbV2";


const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};
const SubLevelsPage = () => {
  const query = useQuery();
  const levelId = query.get("levelId");
  const { path: breadCrumbPath, navigateAndPushState } = useBreadCrumbV2();

  const {
    data: subLevels = [],
    isLoading,
    isError,
    error,
  } = useGetSubLevelsQuery(levelId, { skip: !levelId });

  // هنا بنستخدم الـ lazy query
  const [fetchSemesters, { data: semesters = [], isLoading: loadingSemesters }] = useLazyGetSemestersQuery();

  const handleLevelClick = async (subLevel) => {
    const breadcrumb = {
      label: subLevel.title,
      id: subLevel._id,
    };

    try {
      // استدعي جلب الفصول الدراسية (semesters) عند الضغط
      const result = await fetchSemesters(subLevel._id).unwrap();

      if (result.length === 1) {
        navigateAndPushState(
          `/subjects?semesterId=${result[0]._id}`,
          breadcrumb
        );
      } else if (result.length > 1) {
        navigateAndPushState(
          `/semesters?subLevelId=${subLevel._id}`,
          breadcrumb
        );
      }
    } catch (err) {
      console.error("Failed to fetch semesters:", err);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100">
      <BreadcrumbV2 data={breadCrumbPath} nextPageTitle="المواد الدراسية" />

      <div className="flex flex-col items-center p-12">
        <h1 className="text-3xl font-bold mb-8">الصفوف الفرعية</h1>

        {isLoading && (
          <p className="text-blue-500 animate-pulse text-lg">جاري التحميل...</p>
        )}
        {isError && (
          <p className="text-red-500">
            {error?.data?.message || "حدث خطأ أثناء تحميل البيانات"}
          </p>
        )}

        {!isLoading && subLevels.length === 0 && (
          <p className="text-gray-500 text-md">لا توجد صفوف فرعية متاحة.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {subLevels.map((level) => (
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
      </div>
    </div>
  );
};

export default SubLevelsPage;
