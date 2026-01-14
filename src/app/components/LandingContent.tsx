import React, { useState } from "react";
import { themeColoe } from "../utils/colors";

const LandingContent = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const departments = [
    {
      name: "Law",
      id: 1,
      imageUrl:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop",
      gradient: "from-blue-600 to-indigo-700",
      description: "Legal expertise and guidance",
    },
    {
      name: "Politics",
      id: 2,
      imageUrl:
        "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400&h=300&fit=crop",
      gradient: "from-red-600 to-pink-700",
      description: "Political insights and analysis",
    },
    {
      name: "Christian",
      id: 3,
      imageUrl:
        "https://images.unsplash.com/photo-1438032005730-c779502df39b?w=400&h=300&fit=crop",
      gradient: "from-amber-600 to-orange-700",
      description: "Faith and spiritual resources",
    },
    {
      name: "Tech",
      id: 4,
      imageUrl:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop",
      gradient: "from-emerald-600 to-teal-700",
      description: "Technology and innovation",
    },
    {
      name: "Shop",
      id: 5,
      imageUrl:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
      gradient: "from-purple-600 to-violet-700",
      description: "Browse our collections",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8 pt-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1
            style={{
              color: themeColoe.main,
            }}
            className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4"
          >
            Explore Our Departments
          </h1>
          <p className="text-gray-600 text-lg">
            Discover the perfect resource for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="group relative cursor-pointer"
              onMouseEnter={() => setHoveredId(dept.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={dept.imageUrl}
                    alt={dept.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${dept.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-500`}
                  ></div>

                  <div className="absolute top-3 right-3">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:rotate-90">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors duration-300">
                    {dept.name}
                  </h2>
                  <p className="text-sm text-gray-600 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    {dept.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${dept.gradient} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10`}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LandingContent;
