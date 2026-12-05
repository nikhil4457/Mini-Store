import { useProfile } from "@/hooks/useAuth";
import { splitApiError } from "@/api/apiError";
import { formatDate } from "@/lib/format";
import ErrorState from "@/components/common/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b py-3 last:border-0 sm:flex-row sm:justify-between">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

export default function ProfilePage() {
  const { data: user, isPending, isError, error, refetch } = useProfile();

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-6 text-3xl font-bold">My profile</h1>

      {isPending && (
        <Card>
          <CardContent className="space-y-4 pt-6">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
          </CardContent>
        </Card>
      )}

      {isError && (
        <ErrorState
          message={splitApiError(error).formError}
          onRetry={() => refetch()}
        />
      )}

      {user && (
        <Card>
          <CardHeader>
            <CardTitle>Account details</CardTitle>
          </CardHeader>
          <CardContent>
            <dl>
              <Row label="Name" value={user.name} />
              <Row label="Email" value={user.email} />
              <Row label="Mobile number" value={user.phone} />
              <Row label="Member since" value={formatDate(user.createdAt)} />
            </dl>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
