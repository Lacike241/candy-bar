import {useRouter, useSearchParams} from "next/navigation";

export const useFilterAndSort = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const activeCategory = searchParams.get("category") || "All";
    const sortBy = searchParams.get("sort") || "none";

    const handleSortBy = (sortBy: string) => {
        const params = new URLSearchParams(searchParams);
        params.set("sort", sortBy);
        router.replace(`/products?${params.toString()}`);
    }

    const handleSetCategory = (category: string) => {
        const params = new URLSearchParams(searchParams);
        params.set("category", category);
        router.replace(`/products?${params.toString()}`);
    }
    return {handleSortBy, handleSetCategory, activeCategory, sortBy}
}