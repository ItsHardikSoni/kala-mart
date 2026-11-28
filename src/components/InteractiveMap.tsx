import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Users, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';

const regions = [
  {
    id: 1,
    name: "Rajasthan",
    path: "M150,200 L180,180 L220,190 L240,220 L220,250 L180,240 L150,220 Z",
    centerX: 195,
    centerY: 215,
    specialties: ["Blue Pottery", "Block Printing", "Miniature Paintings", "Bandhej"],
    artisans: 1200,
    crafts: 450,
    color: "#f97316"
  },
  {
    id: 2,
    name: "West Bengal",
    path: "M280,180 L320,170 L340,200 L320,230 L280,220 Z",
    centerX: 310,
    centerY: 200,
    specialties: ["Kantha Embroidery", "Dokra Art", "Terracotta", "Baluchari Sarees"],
    artisans: 980,
    crafts: 380,
    color: "#10b981"
  },
  {
    id: 3,
    name: "Kashmir",
    path: "M200,80 L240,70 L260,100 L220,110 Z",
    centerX: 230,
    centerY: 90,
    specialties: ["Carpet Weaving", "Pashmina Shawls", "Paper Mache", "Walnut Wood Carving"],
    artisans: 450,
    crafts: 200,
    color: "#3b82f6"
  },
  {
    id: 4,
    name: "Tamil Nadu",
    path: "M220,320 L280,310 L300,350 L240,360 Z",
    centerX: 260,
    centerY: 335,
    specialties: ["Tanjore Paintings", "Bronze Sculptures", "Silk Weaving", "Chettinad Tiles"],
    artisans: 1100,
    crafts: 420,
    color: "#f59e0b"
  },
  {
    id: 5,
    name: "Gujarat",
    path: "M120,160 L160,150 L180,180 L140,190 Z",
    centerX: 150,
    centerY: 170,
    specialties: ["Patola Silk", "Ajrakh Printing", "Embroidery", "Tie & Dye"],
    artisans: 890,
    crafts: 350,
    color: "#ec4899"
  },
  {
    id: 6,
    name: "Karnataka",
    path: "M180,260 L240,250 L260,290 L200,300 Z",
    centerX: 220,
    centerY: 275,
    specialties: ["Channapatna Toys", "Mysore Silk", "Sandalwood Carving", "Bidriware"],
    artisans: 720,
    crafts: 290,
    color: "#059669"
  },
  {
    id: 7,
    name: "Uttar Pradesh",
    path: "M220,140 L280,130 L300,170 L240,180 Z",
    centerX: 260,
    centerY: 155,
    specialties: ["Banarasi Sarees", "Zardozi Embroidery", "Brassware", "Marble Inlay"],
    artisans: 1500,
    crafts: 520,
    color: "#dc2626"
  },
  {
    id: 8,
    name: "Bihar",
    path: "M260,140 L300,130 L320,160 L280,170 Z",
    centerX: 290,
    centerY: 150,
    specialties: ["Madhubani Paintings", "Sikki Grass Products", "Wood Carving", "Lacquerware"],
    artisans: 650,
    crafts: 240,
    color: "#7c3aed"
  }
];

const InteractiveMap = () => {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<typeof regions[0] | null>(null);

  const handleRegionClick = (region: typeof regions[0]) => {
    setSelectedRegion(region);
  };

  const handleClosePopup = () => {
    setSelectedRegion(null);
  };

  return (
    <div className="relative">
      <Card className="heritage-card p-8">
        <CardContent className="p-0">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold font-noto mb-2">Interactive Craft Map of India</h3>
            <p className="text-muted-foreground">
              Hover over states to explore crafts, click to navigate to region details
            </p>
          </div>

          {/* Map Container */}
          <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-4">
            <svg
              viewBox="0 0 400 400"
              className="w-full h-96 mx-auto"
              style={{ maxWidth: '500px' }}
            >
              {/* India Outline Background */}
              <path
                d="M100,100 L340,100 L340,360 L100,360 Z"
                fill="#f8fafc"
                stroke="#e2e8f0"
                strokeWidth="2"
              />

              {/* Region Paths */}
              {regions.map((region) => (
                <g key={region.id}>
                  <path
                    d={region.path}
                    fill={hoveredRegion === region.name ? region.color : `${region.color}80`}
                    stroke={region.color}
                    strokeWidth="2"
                    className="cursor-pointer transition-all duration-300 hover:stroke-4"
                    onMouseEnter={() => setHoveredRegion(region.name)}
                    onMouseLeave={() => setHoveredRegion(null)}
                    onClick={() => handleRegionClick(region)}
                  />

                  {/* Region Label */}
                  <text
                    x={region.centerX}
                    y={region.centerY}
                    textAnchor="middle"
                    className="text-xs font-semibold fill-gray-700 pointer-events-none"
                  >
                    {region.name}
                  </text>
                </g>
              ))}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
              <div className="text-sm font-semibold mb-2">Legend</div>
              <div className="space-y-1">
                <div className="flex items-center text-xs">
                  <div className="w-3 h-3 bg-orange-500 rounded mr-2"></div>
                  Rajasthan
                </div>
                <div className="flex items-center text-xs">
                  <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
                  West Bengal
                </div>
                <div className="flex items-center text-xs">
                  <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
                  Kashmir
                </div>
                <div className="flex items-center text-xs">
                  <div className="w-3 h-3 bg-yellow-500 rounded mr-2"></div>
                  Tamil Nadu
                </div>
              </div>
            </div>
          </div>

          {/* Hover Info */}
          {hoveredRegion && (
            <div className="absolute top-4 right-4 bg-white shadow-lg rounded-lg p-4 max-w-xs">
              <div className="flex items-center mb-2">
                <MapPin className="h-4 w-4 text-primary mr-2" />
                <span className="font-semibold">{hoveredRegion}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Click to explore {hoveredRegion}'s unique crafts and artisans
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Region Detail Popup */}
      {selectedRegion && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <Badge className="mb-2" style={{ backgroundColor: selectedRegion.color }}>
                    {selectedRegion.name}
                  </Badge>
                  <h3 className="text-xl font-bold">{selectedRegion.name} Crafts</h3>
                </div>
                <button
                  onClick={handleClosePopup}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1 text-primary" />
                    {selectedRegion.artisans} artisans
                  </div>
                  <div className="flex items-center">
                    <Palette className="h-4 w-4 mr-1 text-primary" />
                    {selectedRegion.crafts} products
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedRegion.specialties.map((specialty, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/regions/${selectedRegion.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="flex-1"
                    onClick={handleClosePopup}
                  >
                    <button className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
                      Explore Region
                    </button>
                  </Link>
                  <button
                    onClick={handleClosePopup}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default InteractiveMap;
