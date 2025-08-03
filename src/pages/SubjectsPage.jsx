import { FaBook, FaDownload } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { baseURL } from "../Api/axiosRequest";
import { useBreadCrumbV2 } from "../hooks/useBreadCrumbV2";
import BreadcrumbV2 from "../components/BreadcrumbV2";
import { useGetSubjectsQuery } from "../services/educationApi";

const useQuery = () => new URLSearchParams(useLocation().search);

const SubjectsPage = () => {
  const query = useQuery();
  const semesterId = query.get("semesterId");

  const { path: breadCrumbPath, navigateAndPushState } = useBreadCrumbV2();

  const {
    data: subjects = [],
    isLoading,
    isError,
    error,
  } = useGetSubjectsQuery(semesterId, {
    skip: !semesterId,
  });

  const handleSubjectClick = (subject) => {
    const breadcrumb = {
      label: subject.title,
      to: `/subjects${location.search || ""}`,
      id: subject._id,
    };

    navigateAndPushState(`/units?subjectId=${subject._id}`, breadcrumb);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100">
      <BreadcrumbV2 data={breadCrumbPath} nextPageTitle="الوحدات الدراسية" />

      <div className="flex flex-col items-center p-12">
        <h1 className="text-3xl font-bold mb-8">المواد الدراسية</h1>

        {isLoading && (
          <div className="text-blue-600 font-medium animate-pulse text-lg mb-6">
            جاري التحميل...
          </div>
        )}

        {isError && (
          <p className="text-red-500 font-semibold mb-6">
            {error?.data?.message || "حدث خطأ أثناء تحميل البيانات"}
          </p>
        )}

        {!isLoading && subjects.length === 0 && (
          <p className="text-gray-500">لا توجد مواد دراسية متاحة حالياً.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-6xl">
          {subjects.map((subject) => (
            <div
              key={subject._id}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center"
            >
              <div
                onClick={() => handleSubjectClick(subject)}
                className="cursor-pointer flex flex-col items-center justify-center text-center"
              >
                <div className="mb-4 text-blue-600">
                  <FaBook size={70} />
                </div>
                <div className="text-lg font-semibold mb-4 underline">
                  {subject.title}
                </div>
              </div>

              {subject.books && subject.books.length > 0 ? (
                subject.books.map((book) =>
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
                )
              ) : (
                <p className="mt-4 text-red-600 font-medium">
                  الكتاب غير متاح الآن
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubjectsPage;
