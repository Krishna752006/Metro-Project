const readline = require('readline');

// ==========================================
// DATA STRUCTURES FROM CONTEXT
// ==========================================

const metroGraphWithDistances = {
  // --- RED LINE ---
  "Miyapur": { "JNTU College": 1.7 },
  "JNTU College": { "Miyapur": 1.7, "KPHB Colony": 1.4 },
  "KPHB Colony": { "JNTU College": 1.4, "Kukatpally": 1.5 },
  "Kukatpally": { "KPHB Colony": 1.5, "Dr. B.R. Ambedkar Balanagar": 1.3 },
  "Dr. B.R. Ambedkar Balanagar": { "Kukatpally": 1.3, "Moosapet": 0.9 },
  "Moosapet": { "Dr. B.R. Ambedkar Balanagar": 0.9, "Bharat Nagar": 1.1 },
  "Bharat Nagar": { "Moosapet": 1.1, "Erragadda": 0.8 },
  "Erragadda": { "Bharat Nagar": 0.8, "ESI Hospital": 1.2 },
  "ESI Hospital": { "Erragadda": 1.2, "S.R. Nagar": 0.8 },
  "S.R. Nagar": { "ESI Hospital": 0.8, "Ameerpet": 0.8 },
  "Ameerpet": { "S.R. Nagar": 0.8, "Punjagutta": 1.1, "Begumpet": 1.5, "Madhura Nagar": 0.8 }, 
  "Punjagutta": { "Ameerpet": 1.1, "Irrum Manzil": 1.0 },
  "Irrum Manzil": { "Punjagutta": 1.0, "Khairatabad": 1.2 },
  "Khairatabad": { "Irrum Manzil": 1.2, "Lakdi-ka-pul": 1.1 },
  "Lakdi-ka-pul": { "Khairatabad": 1.1, "Assembly": 1.0 },
  "Assembly": { "Lakdi-ka-pul": 1.0, "Nampally": 0.8 },
  "Nampally": { "Assembly": 0.8, "Gandhi Bhavan": 0.8 },
  "Gandhi Bhavan": { "Nampally": 0.8, "Osmania Medical College": 1.1 },
  "Osmania Medical College": { "Gandhi Bhavan": 1.1, "MG Bus Station": 0.8 },
  "MG Bus Station": { "Osmania Medical College": 0.8, "Malakpet": 0.9, "Sultan Bazaar": 0.7 }, 
  "Malakpet": { "MG Bus Station": 0.9, "New Market": 1.1 },
  "New Market": { "Malakpet": 1.1, "Musarambagh": 1.0 },
  "Musarambagh": { "New Market": 1.0, "Dilsukhnagar": 1.5 },
  "Dilsukhnagar": { "Musarambagh": 1.5, "Chaitanyapuri": 1.1 },
  "Chaitanyapuri": { "Dilsukhnagar": 1.1, "Victoria Memorial": 1.3 },
  "Victoria Memorial": { "Chaitanyapuri": 1.3, "LB Nagar": 1.4 },
  "LB Nagar": { "Victoria Memorial": 1.4 },

  // --- BLUE LINE ---
  "Nagole": { "Uppal": 1.0 },
  "Uppal": { "Nagole": 1.0, "Stadium": 1.1 },
  "Stadium": { "Uppal": 1.1, "NGRI": 1.2 },
  "NGRI": { "Stadium": 1.2, "Habsiguda": 0.9 },
  "Habsiguda": { "NGRI": 0.9, "Tarnaka": 1.4 },
  "Tarnaka": { "Habsiguda": 1.4, "Mettuguda": 1.3 },
  "Mettuguda": { "Tarnaka": 1.3, "Secunderabad East": 1.6 },
  "Secunderabad East": { "Mettuguda": 1.6, "Parade Ground": 1.5 },
  "Parade Ground": { "Secunderabad East": 1.5, "Paradise": 1.2, "JBS Parade Ground": 0.2 }, 
  "Paradise": { "Parade Ground": 1.2, "Rasoolpura": 1.0 },
  "Rasoolpura": { "Paradise": 1.0, "Prakash Nagar": 1.1 },
  "Prakash Nagar": { "Rasoolpura": 1.1, "Begumpet": 1.4 },
  "Begumpet": { "Prakash Nagar": 1.4, "Ameerpet": 1.5 },
  "Madhura Nagar": { "Ameerpet": 0.8, "Yousufguda": 1.3 },
  "Yousufguda": { "Madhura Nagar": 1.3, "Road No.5 Jubilee Hills": 1.1 },
  "Road No.5 Jubilee Hills": { "Yousufguda": 1.1, "Jubilee Hills Check Post": 0.9 },
  "Jubilee Hills Check Post": { "Road No.5 Jubilee Hills": 0.9, "Peddamma Gudi": 0.9 },
  "Peddamma Gudi": { "Jubilee Hills Check Post": 0.9, "Madhapur": 1.4 },
  "Madhapur": { "Peddamma Gudi": 1.4, "Durgam Cheruvu": 0.9 },
  "Durgam Cheruvu": { "Madhapur": 0.9, "HITEC City": 0.8 },
  "HITEC City": { "Durgam Cheruvu": 0.8, "Raidurg": 1.5 },
  "Raidurg": { "HITEC City": 1.5 },

  // --- GREEN LINE ---
  "JBS Parade Ground": { "Secunderabad West": 1.2, "Parade Ground": 0.2 },
  "Secunderabad West": { "JBS Parade Ground": 1.2, "Gandhi Hospital": 1.1 },
  "Gandhi Hospital": { "Secunderabad West": 1.1, "Musheerabad": 0.9 },
  "Musheerabad": { "Gandhi Hospital": 0.9, "RTC X Roads": 1.3 },
  "RTC X Roads": { "Musheerabad": 1.3, "Chikkadpally": 0.8 },
  "Chikkadpally": { "RTC X Roads": 0.8, "Narayanaguda": 1.0 },
  "Narayanaguda": { "Chikkadpally": 1.0, "Sultan Bazaar": 1.4 },
  "Sultan Bazaar": { "Narayanaguda": 1.4, "MG Bus Station": 0.7 }
};

const fareSlabs = [
  { maxDistance: 2, minFare: 11, maxFare: 12 },
  { maxDistance: 4, minFare: 17, maxFare: 18 },
  { maxDistance: 6, minFare: 28, maxFare: 30 },
  { maxDistance: 9, minFare: 37, maxFare: 40 },
  { maxDistance: 12, minFare: 47, maxFare: 50 },
  { maxDistance: 15, minFare: 51, maxFare: 55 },
  { maxDistance: 18, minFare: 56, maxFare: 60 },
  { maxDistance: 21, minFare: 61, maxFare: 66 },
  { maxDistance: 24, minFare: 65, maxFare: 70 },
  { maxDistance: Infinity, minFare: 69, maxFare: 75 }
];

// Line definitions
const redLine = [
  "Miyapur", "JNTU College", "KPHB Colony", "Kukatpally", "Dr. B.R. Ambedkar Balanagar",
  "Moosapet", "Bharat Nagar", "Erragadda", "ESI Hospital", "S.R. Nagar",
  "Ameerpet", "Punjagutta", "Irrum Manzil", "Khairatabad", "Lakdi-ka-pul",
  "Assembly", "Nampally", "Gandhi Bhavan", "Osmania Medical College", "MG Bus Station",
  "Malakpet", "New Market", "Musarambagh", "Dilsukhnagar", "Chaitanyapuri",
  "Victoria Memorial", "LB Nagar"
];

const blueLine = [
  "Nagole", "Uppal", "Stadium", "NGRI", "Habsiguda",
  "Tarnaka", "Mettuguda", "Secunderabad East", "Parade Ground", "Paradise",
  "Rasoolpura", "Prakash Nagar", "Begumpet", "Ameerpet", "Madhura Nagar", "Yousufguda",
  "Road No.5 Jubilee Hills", "Jubilee Hills Check Post", "Peddamma Gudi", "Madhapur",
  "Durgam Cheruvu", "HITEC City", "Raidurg"
];

const greenLine = [
  "JBS Parade Ground", "Secunderabad West", "Gandhi Hospital", "Musheerabad", "RTC X Roads",
  "Chikkadpally", "Narayanaguda", "Sultan Bazaar", "MG Bus Station"
];

// Interchange stations
const interchangeStations = {
  "Ameerpet": ["red", "blue"],
  "MG Bus Station": ["red", "green"],
  "Parade Ground": ["blue"], // Blue side of interchange
  "JBS Parade Ground": ["green"] // Green side of interchange
};

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function getStationLine(station) {
  if (redLine.includes(station)) return "red";
  if (blueLine.includes(station)) return "blue";
  if (greenLine.includes(station)) return "green";
  return null;
}

function isInterchange(station) {
  return station === "Ameerpet" || station === "MG Bus Station" || 
         station === "Parade Ground" || station === "JBS Parade Ground";
}

function calculateFare(distance) {
  const slab = fareSlabs.find(s => distance <= s.maxDistance);
  return { min: slab.minFare, max: slab.maxFare };
}

function calculateTime(numStations, hasInterchange) {
  const perStationMean = 2.2;
  const interchangeMean = 7;
  const buffer = 0.18; // 18% buffer
  
  const baseTime = (numStations * perStationMean) + (hasInterchange ? interchangeMean : 0);
  const minTime = baseTime * (1 - buffer);
  const maxTime = baseTime * (1 + buffer);
  
  return { min: Math.round(minTime), max: Math.round(maxTime) };
}

// ==========================================
// DIJKSTRA WITH MAX 1 INTERCHANGE
// ==========================================

function findShortestPath(start, end) {
  const startLine = getStationLine(start);
  const endLine = getStationLine(end);

  // Same line - simple Dijkstra
  if (startLine === endLine) {
    return dijkstraSameLine(start, end);
  }

  // Different lines - need interchange
  return dijkstraWithInterchange(start, end, startLine, endLine);
}

function dijkstraSameLine(start, end) {
  const distances = {};
  const previous = {};
  const unvisited = new Set(Object.keys(metroGraphWithDistances));

  // Initialize
  for (let station of unvisited) {
    distances[station] = Infinity;
    previous[station] = null;
  }
  distances[start] = 0;

  while (unvisited.size > 0) {
    // Find unvisited station with minimum distance
    let current = null;
    let minDist = Infinity;
    for (let station of unvisited) {
      if (distances[station] < minDist) {
        minDist = distances[station];
        current = station;
      }
    }

    if (current === null || distances[current] === Infinity) break;
    if (current === end) break;

    unvisited.delete(current);

    // Check neighbors
    const neighbors = metroGraphWithDistances[current] || {};
    for (let neighbor in neighbors) {
      if (!unvisited.has(neighbor)) continue;

      const newDist = distances[current] + neighbors[neighbor];
      if (newDist < distances[neighbor]) {
        distances[neighbor] = newDist;
        previous[neighbor] = current;
      }
    }
  }

  // Reconstruct path
  if (distances[end] === Infinity) {
    return null;
  }

  const path = [];
  let current = end;
  while (current !== null) {
    path.unshift(current);
    current = previous[current];
  }

  return {
    path: path,
    distance: distances[end],
    hasInterchange: false,
    interchangeStation: null
  };
}

function dijkstraWithInterchange(start, end, startLine, endLine) {
  // Determine valid interchange stations
  let validInterchanges = [];

  if ((startLine === "red" && endLine === "blue") || (startLine === "blue" && endLine === "red")) {
    validInterchanges = ["Ameerpet"];
  } else if ((startLine === "red" && endLine === "green") || (startLine === "green" && endLine === "red")) {
    validInterchanges = ["MG Bus Station"];
  } else if ((startLine === "blue" && endLine === "green") || (startLine === "green" && endLine === "blue")) {
    // Parade Ground (Blue) <-> JBS Parade Ground (Green)
    validInterchanges = ["Parade Ground", "JBS Parade Ground"];
  }

  let bestRoute = null;
  let minDistance = Infinity;

  // Try each valid interchange
  for (let interchange of validInterchanges) {
    let route1, route2;

    if (interchange === "Parade Ground" || interchange === "JBS Parade Ground") {
      // Special case: Blue-Green interchange via walkway
      if (startLine === "blue") {
        route1 = dijkstraSameLine(start, "Parade Ground");
        route2 = dijkstraSameLine("JBS Parade Ground", end);
      } else {
        route1 = dijkstraSameLine(start, "JBS Parade Ground");
        route2 = dijkstraSameLine("Parade Ground", end);
      }

      if (route1 && route2) {
        const walkwayDistance = 0.2;
        const totalDist = route1.distance + walkwayDistance + route2.distance;

        if (totalDist < minDistance) {
          minDistance = totalDist;
          // Combine paths, removing duplicate interchange station
          const combinedPath = [...route1.path, ...route2.path.slice(1)];
          bestRoute = {
            path: combinedPath,
            distance: totalDist,
            hasInterchange: true,
            interchangeStation: startLine === "blue" ? "Parade Ground" : "JBS Parade Ground"
          };
        }
      }
    } else {
      // Standard interchange (Ameerpet or MG Bus Station)
      route1 = dijkstraSameLine(start, interchange);
      route2 = dijkstraSameLine(interchange, end);

      if (route1 && route2) {
        const totalDist = route1.distance + route2.distance;

        if (totalDist < minDistance) {
          minDistance = totalDist;
          // Combine paths, removing duplicate interchange station
          const combinedPath = [...route1.path, ...route2.path.slice(1)];
          bestRoute = {
            path: combinedPath,
            distance: totalDist,
            hasInterchange: true,
            interchangeStation: interchange
          };
        }
      }
    }
  }

  return bestRoute;
}

// ==========================================
// MAIN CALCULATOR
// ==========================================

function calculateRoute(start, end) {
  if (start === end) {
    return {
      error: "Start and end stations are the same!"
    };
  }

  if (!metroGraphWithDistances[start]) {
    return {
      error: `Station "${start}" not found in the metro network!`
    };
  }

  if (!metroGraphWithDistances[end]) {
    return {
      error: `Station "${end}" not found in the metro network!`
    };
  }

  const result = findShortestPath(start, end);

  if (!result) {
    return {
      error: "No route found between these stations!"
    };
  }

  const fare = calculateFare(result.distance);
  const numStations = result.path.length - 1; // Number of hops
  const time = calculateTime(numStations, result.hasInterchange);

  return {
    path: result.path,
    distance: result.distance.toFixed(2),
    stations: numStations,
    hasInterchange: result.hasInterchange,
    interchangeStation: result.interchangeStation,
    fare: fare,
    time: time
  };
}

// ==========================================
// CONSOLE INTERFACE
// ==========================================

function displayResult(result) {
  if (result.error) {
    console.log(`\n❌ ERROR: ${result.error}\n`);
    return;
  }

  console.log('\n' + '='.repeat(60));
  console.log('🚇  HYDERABAD METRO ROUTE CALCULATOR');
  console.log('='.repeat(60));
  
  console.log(`\n📍 Route: ${result.path[0]} → ${result.path[result.path.length - 1]}`);
  console.log(`\n🛤️  Path (${result.stations} stations):`);
  
  for (let i = 0; i < result.path.length; i++) {
    const station = result.path[i];
    const isLast = i === result.path.length - 1;
    
    if (result.hasInterchange && station === result.interchangeStation) {
      console.log(`   ${i + 1}. ${station} 🔄 [INTERCHANGE]`);
    } else {
      console.log(`   ${i + 1}. ${station}`);
    }
  }

  console.log(`\n📏 Total Distance: ${result.distance} km`);
  console.log(`💰 Fare: ₹${result.fare.min} - ₹${result.fare.max}`);
  console.log(`⏱️  Estimated Time: ${result.time.min} - ${result.time.max} minutes`);
  
  if (result.hasInterchange) {
    console.log(`\n⚠️  Note: Route includes 1 interchange at ${result.interchangeStation}`);
  }
  
  console.log('\n' + '='.repeat(60) + '\n');
}

function promptUser() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log('\n🚇 Welcome to Hyderabad Metro Route Calculator!\n');

  rl.question('Enter START station: ', (start) => {
    rl.question('Enter END station: ', (end) => {
      const result = calculateRoute(start.trim(), end.trim());
      displayResult(result);
      
      rl.question('\nCalculate another route? (y/n): ', (answer) => {
        rl.close();
        if (answer.toLowerCase() === 'y') {
          promptUser();
        } else {
          console.log('\nThank you for using Hyderabad Metro Calculator! 👋\n');
        }
      });
    });
  });
}

// ==========================================
// START APPLICATION
// ==========================================

promptUser();
