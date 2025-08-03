import { FaCalendarAlt } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { useGetSemestersQuery } from "../services/educationApi"; // ← hook from RTK Query

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const SemestersPage = () => {
  const query = useQuery();
  const levelId = query.get("levelId");

  const {
    data: semesters = [],
    isLoading,
    isError,
    error,
  } = useGetSemestersQuery(levelId, {
    skip: !levelId,
  });

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-gray-100 flex flex-col items-center p-12"
    >
      <h1 className="text-3xl font-bold mb-8">الفصل الدراسي</h1>

      {isLoading && <p className="text-gray-500">جاري التحميل...</p>}
      {isError && (
        <p className="text-red-500">
          {error?.data?.message || "حدث خطأ أثناء تحميل البيانات"}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl">
        {semesters.map((semester) => (
          <Link
            to={`/subjects?semesterId=${semester._id}`}
            key={semester._id}
            className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center hover:bg-[#0093e9] hover:text-white transition"
          >
            <div className="mb-4">
              <FaCalendarAlt size={80} />
            </div>
            <div className="text-xl font-semibold text-center">
              {semester.title}
            </div>
          </Link>
        ))}
      </div>

      {!isLoading && semesters.length === 0 && (
        <p className="text-gray-600 py-8">لا توجد فصول متاحة حالياً.</p>
      )}
    </div>
  );
};

export default SemestersPage;
