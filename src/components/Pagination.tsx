"use client";
import { useRouter, useSearchParams } from "next/navigation";

const Pagination = ({ hasNext, totalCount, limit, shown }: {
    hasNext: boolean;
    totalCount: number;
    limit: number;
    shown: number;
}) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleViewMore = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("number_of_products", String(limit + 25));
        router.push(`?${params.toString()}`, { scroll: false });
    };

    return (
        <div className="flex flex-col items-center gap-4 mt-12">
            <p className="text-sm text-gray-500">
                Viewing {shown} out of {totalCount}
            </p>
            {hasNext && (
                <button
                    onClick={handleViewMore}
                    className="ring-1 ring-black rounded-2xl px-8 py-2 text-sm font-semibold hover:bg-black hover:text-white transition-all"
                >
                    View more
                </button>
            )}
        </div>
    );
};

export default Pagination;