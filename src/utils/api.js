// Mock patient data
const mockPatients = [
  {
    id: 1,
    name: "John Smith",
    age: 45,
    contact: "john.smith@email.com | (555) 123-4567",
    condition: "Hypertension",
    address: "123 Main St, City, State",
    lastVisit: "2024-01-15",
    bloodGroup: "A+",
    allergies: ["Penicillin", "Shellfish"],
    medications: ["Lisinopril 10mg", "Aspirin 81mg"],
  },
  {
    id: 2,
    name: "Sarah Johnson",
    age: 32,
    contact: "sarah.j@email.com | (555) 987-6543",
    condition: "Diabetes Type 2",
    address: "456 Oak Ave, City, State",
    lastVisit: "2024-01-10",
    bloodGroup: "B+",
    allergies: [],
    medications: ["Metformin 500mg", "Insulin Glargine"],
  },
  {
    id: 3,
    name: "Michael Brown",
    age: 58,
    contact: "m.brown@email.com | (555) 456-7890",
    condition: "Arthritis",
    address: "789 Pine Rd, City, State",
    lastVisit: "2024-01-08",
    bloodGroup: "O+",
    allergies: ["Ibuprofen"],
    medications: ["Celecoxib 200mg", "Calcium Supplement"],
  },
  {
    id: 4,
    name: "Emily Davis",
    age: 29,
    contact: "emily.davis@email.com | (555) 234-5678",
    condition: "Asthma",
    address: "321 Elm St, City, State",
    lastVisit: "2024-01-12",
    bloodGroup: "AB+",
    allergies: ["Dust", "Pollen"],
    medications: ["Albuterol Inhaler", "Montelukast 10mg"],
  },
  {
    id: 5,
    name: "Robert Wilson",
    age: 67,
    contact: "r.wilson@email.com | (555) 876-5432",
    condition: "Heart Disease",
    address: "654 Maple Dr, City, State",
    lastVisit: "2024-01-05",
    bloodGroup: "A-",
    allergies: ["Statin drugs"],
    medications: ["Atorvastatin 20mg", "Clopidogrel 75mg"],
  },
  {
    id: 6,
    name: "Lisa Anderson",
    age: 41,
    contact: "lisa.a@email.com | (555) 345-6789",
    condition: "Migraine",
    address: "987 Birch Ln, City, State",
    lastVisit: "2024-01-14",
    bloodGroup: "B-",
    allergies: ["Sulfa drugs"],
    medications: ["Sumatriptan 50mg", "Propranolol 40mg"],
  },
];

// Simulate API call with delay
export const fetchPatients = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random error (10% chance)
      if (Math.random() < 0.1) {
        reject(new Error("Failed to fetch patients"));
      } else {
        resolve([...mockPatients]);
      }
    }, 1000);
  });
};
