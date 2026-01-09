
import LocationCrudSimple from "./_components/LocationCrudSimple";


export const dynamic = "force-dynamic";

export default async function LocationsPage({ searchParams }) {
  const page = parseInt(searchParams?.page) || 1;
  const limit = parseInt(searchParams?.limit) || 10;
  const q = searchParams?.q || "";

  const initial = await getLocationsServer({ page, limit, q });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Locations</h1>

      <LocationCrudSimple
        initialData={initial}
        defaultPage={page}
        defaultLimit={limit}
        defaultQ={q}
      />
    </div>
  );
}
