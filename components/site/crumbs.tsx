import Link from "next/link";

export function Crumbs({ name }: { name: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-label">
      <ol className="flex items-center gap-2">
        <li>
          <Link href="/" className="muted inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Home
          </Link>
        </li>
        <li aria-hidden="true" className="muted">
          /
        </li>
        <li aria-current="page">{name}</li>
      </ol>
    </nav>
  );
}
