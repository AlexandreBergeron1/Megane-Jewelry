"use client";
import Image from "next/image";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SearchBar = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const isHomePage = pathname === "/";
    const [name, setName] = useState(searchParams.get("name") || "");

    // Sync the input with the URL: if the search term is removed, clear the box
    useEffect(() => {
        const urlName = searchParams.get("name") || "";
        setName(urlName);
    }, [searchParams]);

    useEffect(() => {
    if (!isHomePage) return; // only auto-update on homepage

    const timeout = setTimeout(() => {
        const params = new URLSearchParams();
        const term = name.trim();
        if (term) params.set("name", term);

        // Keep the category, color, and sort, but reset the page
        for (const key of ["cat", "subcat", "color", "sort", "availability", "number_of_products"]) {
            const value = searchParams.get(key);
            if (value) params.set(key, value);
        }

        const query = params.toString();
        router.push(query ? `/?${query}` : "/");
    }, 300);

    return () => clearTimeout(timeout);
}, [name]);

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const term = name.trim();
    if (!term) return;

    const params = new URLSearchParams({ name: term });
    router.push(`/?${params.toString()}`);
};

    return (
        <form className="flex justify-between w-[400px] items-center border bg-transparent border-black/15 gap-3 px-4 py-2 rounded-xl" onSubmit={handleSearch}>
            <input
                type="text"
                name="name"
                placeholder="Search"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-transparent flex-1 outline-none focus:outline-none"
            />
            <button className="cursor-pointer text-white p-2 rounded-md hover:bg-gray">
                <Image src="/search.png" alt="search" width={16} height={16}/>
            </button>
        </form>
    )
} 

export default SearchBar;