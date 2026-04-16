export default function Dashboard() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-gray-800">שלום, מפקדת</h2>
      
      {/* כרטיסיות נתונים */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-blue-600 text-center">
          <h3 className="text-gray-500 font-bold">בקשות ממתינות</h3>
          <p className="text-4xl font-black mt-2 text-blue-900">12</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-red-600 text-center">
          <h3 className="text-gray-500 font-bold">מלאי חסר</h3>
          <p className="text-4xl font-black mt-2 text-red-600">4</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-green-600 text-center">
          <h3 className="text-gray-500 font-bold">הנפקות היום</h3>
          <p className="text-4xl font-black mt-2 text-green-600">8</p>
        </div>
      </div>

      {/* כפתורי פעולה גדולים */}
      <div className="flex flex-col md:flex-row gap-6">
        <a href="/issue" className="flex-1 bg-blue-600 text-white text-center p-12 rounded-3xl text-3xl font-bold shadow-lg hover:bg-blue-700 transition-all no-underline">
          הנפקה חדשה (+)
        </a>
        <button className="flex-1 bg-white text-blue-600 border-4 border-blue-600 p-12 rounded-3xl text-3xl font-bold shadow-md hover:bg-blue-50 transition-all text-center">
          זיכוי ציוד
        </button>
      </div>
    </div>
  )
}
