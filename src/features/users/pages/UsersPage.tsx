"use client";

import { useState } from "react";
import { useUsers } from "../hooks/useUsers";
import { UserSearchInput } from "../components/UserSearchInput";
import { UserTable } from "../components/UserTable";
import { LoadingSpinner } from "@/src/shared/components/LoadingSpinner";
import { ErrorMessage } from "@/src/shared/components/ErrorMessage";
import { EmptyState } from "@/src/shared/components/EmptyState";

export function UsersPage() {
  const { users, loading, error, refetch } = useUsers();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <UserSearchInput value={searchQuery} onChange={setSearchQuery} />

      {loading && <LoadingSpinner />}

      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && filteredUsers.length === 0 && (
        <EmptyState
          message={
            searchQuery
              ? `No users found matching "${searchQuery}"`
              : "No users available"
          }
        />
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <UserTable users={filteredUsers} />
      )}
    </div>
  );
}
