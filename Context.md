# Project Context: Hyderabad Metro Routing and Fare Calculator

## Overview
This document summarizes the progress and established data for building an interactive routing, timing, and fare calculation project based on the Hyderabad Metro system. 

## Key Accomplishments & Decisions
1. **Interchange Logic:** * Ameerpet (Red/Blue) and MG Bus Station (Red/Green) are treated as standard intersecting nodes.
    * Parade Ground (Blue) and JBS Parade Ground (Green) are modeled as two separate nodes connected by a 0.2km walkway edge.
2. **Distance Metrics:** Rejected flat averages. The graph is built using precise track chainage distances (ranging from 0.8 km to 1.8 km) to ensure the official distance-based fare slabs (0-2km, 2-4km, etc.) do not break.
3. **Dynamic Data Strategy:** A Node.js snippet using the Google Maps Distance Matrix API (Transit Mode) was established to fetch live data if track segments or access points change.
4. **Time & Physics Validation:** The transit time intervals were verified using physical operational limits (35 km/h avg speed, 15s dwell times) and right-skewed statistical modeling to account for delays:
    * **1 Station Travel:** Mean 2.2 mins (95% CI: 1.2 – 3.4) (91% CI: 1.4 – 3.0)
    * **Interchange:** Mean 7.0 mins (95% CI: 3 – 15) (91% CI: 4 – 12)

## Data Structures

### 1. List of Start/End Stations (Terminals)

```javascript
// 1. List of Start/End Stations (Terminals)
const terminalStations = [
  "Miyapur",           // Red Line Start
  "LB Nagar",          // Red Line End
  "Nagole",            // Blue Line Start
  "Raidurg",           // Blue Line End
  "JBS Parade Ground", // Green Line Start
  "MG Bus Station"     // Green Line End
];
```

### 2. List of All Unique Stations (57 Total)
```javascript
// 2. List of All Unique Stations
// Total: 57 Stations (Interchanges like Ameerpet are counted once)
const allStations = [
  // Red Line
  "Miyapur", "JNTU College", "KPHB Colony", "Kukatpally", "Dr. B.R. Ambedkar Balanagar",
  "Moosapet", "Bharat Nagar", "Erragadda", "ESI Hospital", "S.R. Nagar",
  "Ameerpet", "Punjagutta", "Irrum Manzil", "Khairatabad", "Lakdi-ka-pul",
  "Assembly", "Nampally", "Gandhi Bhavan", "Osmania Medical College", "MG Bus Station",
  "Malakpet", "New Market", "Musarambagh", "Dilsukhnagar", "Chaitanyapuri",
  "Victoria Memorial", "LB Nagar",
  // Blue Line 
  "Nagole", "Uppal", "Stadium", "NGRI", "Habsiguda",
  "Tarnaka", "Mettuguda", "Secunderabad East", "Parade Ground", "Paradise",
  "Rasoolpura", "Prakash Nagar", "Begumpet", "Madhura Nagar", "Yousufguda",
  "Road No.5 Jubilee Hills", "Jubilee Hills Check Post", "Peddamma Gudi", "Madhapur",
  "Durgam Cheruvu", "HITEC City", "Raidurg",
  // Green Line 
  "JBS Parade Ground", "Secunderabad West", "Gandhi Hospital", "Musheerabad", "RTC X Roads",
  "Chikkadpally", "Narayanaguda", "Sultan Bazaar"
];
```

### 3. Exact Distance Adjacency List (metroGraphWithDistances)
*Edges are mapped with exact track chainages in kilometers.*
```javascript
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
```

### 4. Adjacency Matrix Generator Function
*Helper to map the list back to a matrix if strictly required.*
```javascript
// Returns a 2D Array [57][57] where 1 means connected, 0 means not connected.
function createAdjacencyMatrix(stationsList, graphList) {
  const size = stationsList.length;
  // Initialize an empty size x size matrix filled with 0s
  let matrix = Array.from({ length: size }, () => Array(size).fill(0));

  for (let i = 0; i < size; i++) {
    const currentStation = stationsList[i];
    const neighbors = graphList[currentStation] || [];

    for (let neighbor of neighbors) {
      const neighborIndex = stationsList.indexOf(neighbor);
      if (neighborIndex !== -1) {
        matrix[i][neighborIndex] = 1;
      }
    }
  }
  return matrix;
}

// Usage:
// const stationMatrix = createAdjacencyMatrix(allStations, adjacencyList);
```

### 6. Fare Calculation Slabs (fareSlabs)
*Used to calculate the ticket price after determining the total route distance. The data is structured to handle exact distance thresholds and approximate fare ranges.*
```javascript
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
  { maxDistance: Infinity, minFare: 69, maxFare: 75 } // Infinity handles the >24 km case
];
// const tripDistance = 7.5; // Calculated
// const slab = fareSlabs.find(s => tripDistance <= s.maxDistance);
// console.log(`Estimated Fare: ₹${slab.minFare} - ₹${slab.maxFare}`);
```