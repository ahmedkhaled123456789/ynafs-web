import { FaSchool, FaUserGraduate, FaUniversity } from "react-icons/fa";
import { useBreadCrumbV2 } from "../hooks/useBreadCrumbV2";
import BreadcrumbV2 from "../components/BreadcrumbV2";
 import { useGetStagesQuery, useGetCategoriesQuery } from "../services/educationApi"; 

const StagesPage = () => {
  const { path: breadCrumbPath, navigateAndPushState } = useBreadCrumbV2();

  // 1. Fetch categories first
  const {
    data: categories = [],
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useGetCategoriesQuery();

  // 2. Get first category id
  const catId = categories?.[0]?._id;

  // 3. Fetch stages based on selected category
  const {
    data: stages = [],
    isLoading: stagesLoading,
    error: stagesError,
  } = useGetStagesQuery(catId, {
    skip: !catId, // prevent query until catId is available
  });

  const handleStageClick = (stage) => {
    navigateAndPushState(`/levels?stageId=${stage._id}`, {
  label: stage.title,
  id: stage._id,
});
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 flex flex-col">
      {/* Breadcrumb */}
      <BreadcrumbV2 data={breadCrumbPath} nextPageTitle="الصفوف الدراسية" />

      <div className="flex flex-col items-center p-12">
        <h2 className="text-3xl font-bold mb-8">المراحل الدراسية</h2>

        {categoriesLoading || stagesLoading ? (
          <p className="text-gray-500 text-lg">جاري تحميل المراحل الدراسية...</p>
        ) : categoriesError || stagesError ? (
          <p className="text-red-500">
            {categoriesError?.message || stagesError?.message || "حدث خطأ أثناء تحميل البيانات"}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl">
            {stages.map((stage, index) => (
              <button
                key={stage._id}
                onClick={() => handleStageClick(stage)}
                className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center hover:bg-[#0093e9] hover:text-white transition"
              >
                <div className="mb-4">
                  {index === 0 ? (
                    <FaSchool size={100} />
                  ) : index === 1 ? (
                    <FaUserGraduate size={100} />
                  ) : (
                    <FaUniversity size={100} />
                  )}
                </div>
                <div className="text-2xl font-semibold text-center">{stage.title}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StagesPage;
