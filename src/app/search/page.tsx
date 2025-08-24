"use client";

import { useState, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Search, X, Loader2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import Link from "next/link";
import { api } from "@/trpc/react";

interface SearchResult {
  id: number;
  name: string | null;
  createdAt: Date;
  createdBy: {
    name: string | null;
    image: string | null;
  };
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery] = useDebounce(searchQuery, 500);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const { data: allPosts, isLoading: postsLoading } =
    api.post.getAll.useQuery();

  useEffect(() => {
    if (debouncedQuery.trim() && allPosts) {
      performSearch(debouncedQuery, allPosts);
    } else {
      setSearchResults([]);
      setHasSearched(false);
    }
  }, [debouncedQuery, allPosts]);

  const performSearch = (query: string, posts: SearchResult[]) => {
    if (!query.trim() || !posts) return;

    const filteredPosts = posts.filter((post) =>
      post.name?.toLowerCase().includes(query.trim().toLowerCase()),
    );

    setSearchResults(filteredPosts);
    setHasSearched(true);

    // Add to recent searches if not already present
    if (!recentSearches.includes(query.trim())) {
      setRecentSearches((prev) => [query.trim(), ...prev.slice(0, 9)]);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setHasSearched(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && allPosts) {
      performSearch(searchQuery, allPosts);
    }
  };

  const removeRecentSearch = (search: string) => {
    setRecentSearches((prev) => prev.filter((s) => s !== search));
  };

  const getInitials = (name: string | null) => {
    if (!name) return "??";
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Show loading state while fetching posts
  if (postsLoading) {
    return (
      <div className="min-h-screen bg-white p-6 dark:bg-gray-900">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="mb-4 h-12 w-12 animate-spin text-blue-500" />
            <div className="text-center">
              <p className="mb-2 text-lg font-medium text-gray-700 dark:text-gray-300">
                로딩 중...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-6 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        {/* Breadcrumb Navigation */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink
                href="/"
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                홈
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-gray-900 dark:text-white">
                검색
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Search Header */}
        <h1 className="mb-8 text-3xl font-bold text-black dark:text-white">
          검색
        </h1>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Input
            type="text"
            placeholder="게시물 내용이나 사용자 이름으로 검색"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            className="h-12 w-full rounded-lg border-0 bg-gray-100 px-4 pr-12 text-lg focus:bg-white focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400 dark:focus:bg-gray-700"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearSearch}
              className="absolute top-1/2 right-3 h-8 w-8 -translate-y-1/2 transform rounded-full bg-gray-200 p-1 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
            >
              <X className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            </Button>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="mb-4 h-12 w-12 animate-spin text-blue-500" />
            <div className="text-center">
              <p className="mb-2 text-lg font-medium text-gray-700 dark:text-gray-300">
                검색 중...
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                &ldquo;{debouncedQuery}&rdquo;에 대한 결과를 찾고 있습니다
              </p>
            </div>
          </div>
        )}

        {/* Search Results */}
        {hasSearched && !isLoading && (
          <div className="mb-8">
            <h2 className="mb-6 text-xl font-bold text-black dark:text-white">
              검색 결과 ({searchResults.length}개)
            </h2>

            {searchResults.length === 0 ? (
              <div className="py-16 text-center">
                <Search className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
                <p className="mb-2 text-xl text-gray-500 dark:text-gray-400">
                  검색 결과가 없습니다
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-500">
                  다른 키워드로 다시 시도해보세요
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {searchResults.map((result) => (
                  <div
                    key={result.id}
                    className="rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    <div className="flex items-start space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={result.createdBy.image ?? ""} />
                        <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400">
                          {getInitials(result.createdBy.name)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex items-center space-x-2">
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {result.createdBy.name ?? "Unknown User"}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {formatDistanceToNow(new Date(result.createdAt), {
                              addSuffix: true,
                              locale: ko,
                            })}
                          </span>
                        </div>

                        <div className="mb-3 text-gray-700 dark:text-gray-300">
                          <Link href={`/post/${result.id}/view`}>
                            {result.name ?? "Untitled Post"}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Divider */}
        {!hasSearched && (
          <div className="mb-8 border-t border-gray-200 dark:border-gray-700"></div>
        )}

        {/* Recent Search Items */}
        {!hasSearched && (
          <>
            <h2 className="mb-6 text-xl font-bold text-black dark:text-white">
              최근 검색 항목
            </h2>

            {recentSearches.length === 0 ? (
              <div className="py-16 text-center">
                <Search className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
                <p className="text-lg text-gray-400 dark:text-gray-500">
                  최근 검색 내역이 없습니다
                </p>
                <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">
                  검색을 시작해보세요
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentSearches.map((search, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg bg-gray-50 p-3 transition-colors hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    <span className="text-gray-700 dark:text-gray-300">
                      {search}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeRecentSearch(search)}
                      className="h-6 w-6 p-1 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
