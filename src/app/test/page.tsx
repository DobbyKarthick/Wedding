export default function TestPage() {
  return (
    <div className="min-h-screen mahal-gradient flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">Test Page</h1>
        <p className="text-xl">If you can see this with a purple gradient background, the styling is working!</p>
        <div className="mt-8">
          <button className="btn-primary-gradient px-6 py-3 rounded-full font-bold">
            Test Button
          </button>
        </div>
      </div>
    </div>
  );
}
