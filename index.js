const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ============================================================
// DATA
// ============================================================

// Sport routes: single-pitch bolted climbing routes.
// grade uses the French sport grading scale; region is the crag location.
const sportRoutes = [
  { id: 1, name: "Sunset Arete", grade: "6a", region: "Krabi", length: 22, bolts: 8 },
  { id: 2, name: "Dragon's Spine", grade: "7a", region: "Krabi", length: 28, bolts: 11 },
  { id: 3, name: "Golden Hands", grade: "6b", region: "Kalymnos", length: 25, bolts: 10 },
  { id: 4, name: "Sea Breeze", grade: "5c", region: "Kalymnos", length: 18, bolts: 7 },
  { id: 5, name: "Iron Curtain", grade: "7b", region: "Siurana", length: 30, bolts: 12 },
  { id: 6, name: "White Wall", grade: "6c", region: "Siurana", length: 24, bolts: 9 },
  { id: 7, name: "Morning Glory", grade: "6a", region: "Railay", length: 20, bolts: 8 },
  { id: 8, name: "Tiger Line", grade: "7a", region: "Railay", length: 27, bolts: 11 },
  { id: 9, name: "Coral Crack", grade: "5c", region: "Krabi", length: 16, bolts: 6 },
  { id: 10, name: "Shadow Play", grade: "6b", region: "Siurana", length: 26, bolts: 10 },
  { id: 11, name: "Blue Horizon", grade: "6c", region: "Kalymnos", length: 23, bolts: 9 },
  { id: 12, name: "Phoenix Flight", grade: "7b", region: "Railay", length: 31, bolts: 13 },
  { id: 13, name: "Silent Storm", grade: "6a", region: "Kalymnos", length: 21, bolts: 8 },
  { id: 14, name: "Granite Dream", grade: "7a", region: "Siurana", length: 29, bolts: 12 },
  { id: 15, name: "Ocean View", grade: "5c", region: "Railay", length: 17, bolts: 7 },
  { id: 16, name: "Red Rock Roof", grade: "7b", region: "Krabi", length: 32, bolts: 13 },
  { id: 17, name: "Emerald Slab", grade: "6b", region: "Railay", length: 24, bolts: 9 },
  { id: 18, name: "Thunder Ridge", grade: "6c", region: "Krabi", length: 25, bolts: 10 },
  { id: 19, name: "Crystal Face", grade: "6a", region: "Siurana", length: 22, bolts: 8 },
  { id: 20, name: "Falcon Wall", grade: "7a", region: "Kalymnos", length: 28, bolts: 11 },
];

// Multi-pitch routes: long routes climbed over several pitches.
const multiPitchRoutes = [
  { id: 1, name: "Skyline Traverse", region: "Dolomites", length: 320, pitches: 9, commitment: "High" },
  { id: 2, name: "Eagle Buttress", region: "Yosemite", length: 280, pitches: 8, commitment: "High" },
  { id: 3, name: "North Pillar", region: "Chamonix", length: 400, pitches: 12, commitment: "Serious" },
  { id: 4, name: "Sunlit Ridge", region: "Dolomites", length: 260, pitches: 7, commitment: "Moderate" },
  { id: 5, name: "Granite Highway", region: "Yosemite", length: 350, pitches: 10, commitment: "High" },
  { id: 6, name: "Cloud Ladder", region: "Chamonix", length: 300, pitches: 9, commitment: "High" },
  { id: 7, name: "Alpine Dream", region: "Dolomites", length: 240, pitches: 6, commitment: "Moderate" },
  { id: 8, name: "Vertical Mile", region: "Yosemite", length: 420, pitches: 13, commitment: "Serious" },
  { id: 9, name: "Frozen Spire", region: "Chamonix", length: 380, pitches: 11, commitment: "Serious" },
  { id: 10, name: "Golden Tower", region: "Dolomites", length: 220, pitches: 6, commitment: "Moderate" },
  { id: 11, name: "Storm Chaser", region: "Yosemite", length: 310, pitches: 9, commitment: "High" },
  { id: 12, name: "Ice Chimney", region: "Chamonix", length: 340, pitches: 10, commitment: "High" },
  { id: 13, name: "Sunrise Wall", region: "Dolomites", length: 200, pitches: 5, commitment: "Moderate" },
  { id: 14, name: "Condor Route", region: "Yosemite", length: 360, pitches: 11, commitment: "Serious" },
  { id: 15, name: "Mont Blanc Line", region: "Chamonix", length: 440, pitches: 14, commitment: "Serious" },
  { id: 16, name: "Marble Crack", region: "Dolomites", length: 250, pitches: 7, commitment: "Moderate" },
  { id: 17, name: "Half Dome Face", region: "Yosemite", length: 390, pitches: 12, commitment: "Serious" },
  { id: 18, name: "Needle Point", region: "Chamonix", length: 290, pitches: 8, commitment: "High" },
  { id: 19, name: "Cathedral Ridge", region: "Dolomites", length: 270, pitches: 8, commitment: "High" },
  { id: 20, name: "Nose Direct", region: "Yosemite", length: 460, pitches: 15, commitment: "Serious" },
  { id: 21, name: "Aiguille Route", region: "Chamonix", length: 330, pitches: 10, commitment: "High" },
  { id: 22, name: "Tower Bridge", region: "Dolomites", length: 210, pitches: 6, commitment: "Moderate" },
  { id: 23, name: "El Cap Shield", region: "Yosemite", length: 410, pitches: 13, commitment: "Serious" },
  { id: 24, name: "Glacier Rib", region: "Chamonix", length: 300, pitches: 9, commitment: "High" },
];

// Bouldering problems: short, rope-less climbs graded on the V-scale.
const boulderingProblems = [
  { id: 1, name: "Pocket Rocket", area: "Fontainebleau", difficulty: "V4", height: 4 },
  { id: 2, name: "Slab Master", area: "Fontainebleau", difficulty: "V2", height: 3 },
  { id: 3, name: "Crimp City", area: "Bishop", difficulty: "V6", height: 5 },
  { id: 4, name: "Highball Hero", area: "Bishop", difficulty: "V8", height: 7 },
  { id: 5, name: "Sloper Heaven", area: "Rocklands", difficulty: "V5", height: 4 },
  { id: 6, name: "Dyno King", area: "Rocklands", difficulty: "V7", height: 5 },
  { id: 7, name: "Mantle Madness", area: "Fontainebleau", difficulty: "V3", height: 3 },
  { id: 8, name: "Overhang Alley", area: "Bishop", difficulty: "V6", height: 6 },
  { id: 9, name: "Balance Beam", area: "Rocklands", difficulty: "V2", height: 3 },
  { id: 10, name: "Power Pinch", area: "Fontainebleau", difficulty: "V5", height: 4 },
  { id: 11, name: "The Prow", area: "Bishop", difficulty: "V7", height: 6 },
  { id: 12, name: "Granite Grip", area: "Rocklands", difficulty: "V4", height: 4 },
  { id: 13, name: "Sandstone Sting", area: "Fontainebleau", difficulty: "V6", height: 5 },
  { id: 14, name: "Roof Rat", area: "Bishop", difficulty: "V8", height: 5 },
  { id: 15, name: "Edge of Reason", area: "Rocklands", difficulty: "V3", height: 3 },
  { id: 16, name: "Compression Test", area: "Fontainebleau", difficulty: "V7", height: 5 },
  { id: 17, name: "Toe Hook Traverse", area: "Bishop", difficulty: "V5", height: 4 },
  { id: 18, name: "Jug Haul", area: "Rocklands", difficulty: "V2", height: 4 },
];

// ============================================================
// ENDPOINTS
// ============================================================

// GET /sport-routes
// Query params:
//   grade (optional): filter by exact grade (e.g. "6a", "7b") — case-insensitive
//   region (optional): filter by region (e.g. "Krabi") — case-insensitive
// Both filters are combinable (grade AND region).
app.get("/sport-routes", (req, res) => {
  let results = [...sportRoutes];
  const { grade, region } = req.query;

  if (grade) {
    results = results.filter(
      (r) => r.grade.toLowerCase() === grade.toLowerCase()
    );
  }

  if (region) {
    results = results.filter(
      (r) => r.region.toLowerCase() === region.toLowerCase()
    );
  }

  res.json(results);
});

// GET /multi-pitch-routes
// Query params:
//   sort (optional): "name" (ascending) or "length" (descending)
//   page (optional): page number, default 1
//   limit (optional): items per page, default 4
app.get("/multi-pitch-routes", (req, res) => {
  let results = [...multiPitchRoutes];
  const { sort, page, limit } = req.query;

  if (sort === "name") {
    results.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
  } else if (sort === "length") {
    results.sort((a, b) => b.length - a.length);
  }

  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 4;
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  results = results.slice(startIndex, endIndex);

  res.json(results);
});

// GET /bouldering-problems
// Query params:
//   search (optional): matches name or area (case-insensitive)
//   difficulty (optional): filter by exact V-grade (e.g. "V6") — case-insensitive
// search and difficulty are combinable.
app.get("/bouldering-problems", (req, res) => {
  let results = [...boulderingProblems];
  const { search, difficulty } = req.query;

  if (search) {
    const searchLower = search.toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.area.toLowerCase().includes(searchLower)
    );
  }

  if (difficulty) {
    results = results.filter(
      (p) => p.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
  }

  res.json(results);
});

// ============================================================
// START SERVER
// ============================================================

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Set A API (Outdoor Sport Climbing Routes) running on port ${PORT}`);
});
