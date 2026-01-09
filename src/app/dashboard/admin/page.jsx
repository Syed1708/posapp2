
export default async function adminPage() {

  return (
    <div>
      <h1>Wellcome Admin</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <div className="p-6 bg-card rounded-xl shadow">
        <h2 className="text-xl font-semibold">Total Sales</h2>
        <p className="text-3xl mt-2">$12,450</p>
      </div>

      <div className="p-6 bg-card rounded-xl shadow">
        <h2 className="text-xl font-semibold">Customers</h2>
        <p className="text-3xl mt-2">830</p>
      </div>

      <div className="p-6 bg-card rounded-xl shadow">
        <h2 className="text-xl font-semibold">Products</h2>
        <p className="text-3xl mt-2">320</p>
      </div>

    </div>
    </div>
  );
}
