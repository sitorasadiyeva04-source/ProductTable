
function Header() {
  return (
    <header className="bg-white border-b px-8 py-5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Product<span className="text-blue-600">Store</span>
        </h1>

        <p className="text-gray-500">
          Inventory Management
        </p>
      </div>
    </header>
  );
}

export default Header;
