const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Support Private Network Access (PNA) for local files (file:// origins)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Private-Network', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    return res.sendStatus(200);
  }
  next();
});

app.use(cors());

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Load shared datasets from diets.js
const { allergySubstitutions, vegSubstitutions, eggtarianSubstitutions, regionalDiets, exercisePlans } = require('./diets');

// Load database manager
const db = require('./db');

// Helper to round food portions to human-realistic cooking measurements
function roundQuantity(qty, unit) {
  if (unit === 'g') {
    // Round dry ingredients to the nearest 5g, min 5g
    let rounded = Math.round(qty / 5) * 5;
    return rounded < 5 ? 5 : rounded;
  }
  if (unit === 'ml') {
    // Round liquids to the nearest 10ml, min 10ml
    let rounded = Math.round(qty / 10) * 10;
    return rounded < 10 ? 10 : rounded;
  }
  if (['pcs', 'piece', 'pieces', 'slice', 'slices', 'cup', 'cups', 'glass', 'glasses', 'scoop', 'scoops'].includes(unit)) {
    // Round to the nearest 0.5 portion, min 0.5
    let rounded = Math.round(qty * 2) / 2;
    return rounded < 0.5 ? 0.5 : rounded;
  }
  // Default to 1 decimal place, min 0.1
  let rounded = Math.round(qty * 10) / 10;
  return rounded < 0.1 ? 0.1 : rounded;
}

// Helper to dynamically adapt base diet menu items before portion scaling is applied
function customizeDiet(baseDiet, category, targetCalories, goal) {
  // Deep copy baseDiet to prevent mutating the global reference regionalDiets
  let customDiet = JSON.parse(JSON.stringify(baseDiet));

  // 1. Calorie-based additions/removals
  if (targetCalories > 2200) {
    // Append a nutrient-dense post-workout/night meal block
    customDiet.push({
      meal: 'Post-Workout / Late Night',
      items: [
        { name: 'Cow\'s Milk', baseQty: 250, unit: 'ml', calories: 150, allergens: ['dairy'] },
        { name: 'Almonds', baseQty: 10, unit: 'g', calories: 60, allergens: ['nuts'] },
        { name: 'Banana', baseQty: 1, unit: 'pcs', calories: 90, allergens: [] }
      ]
    });
  } else if (targetCalories < 1400) {
    // Remove heavy liquid calories to keep meals volumetrically satisfying
    customDiet.forEach(meal => {
      meal.items = meal.items.filter(item => {
        const lowerName = item.name.toLowerCase();
        // Remove high-calorie shakes, honey, butter, raita etc. to meet small budget
        if (lowerName.includes('shake') || lowerName.includes('smoothie') || lowerName.includes('butter') || lowerName.includes('ghee')) {
          return false;
        }
        return true;
      });
    });
  }

  // 2. BMI Category / Weight-based adaptations
  if (category === 'Overweight' || category === 'Obese') {
    // Swap simple/heavy carbs with high-fiber or lower-calorie alternatives
    customDiet.forEach(meal => {
      meal.items.forEach(item => {
        if (item.name === 'White Rice' || item.name === 'Jeera Rice') {
          item.name = 'Brown Rice';
          item.calories = Math.round(item.calories * 0.9); // adjusted calories
        } else if (item.name === 'Wheat Roti' || item.name === 'Chapati') {
          item.name = 'Gluten-Free Ragi/Jowar Roti';
          item.calories = Math.round(item.calories * 0.95);
        } else if (item.name.includes('Full Fat')) {
          item.name = item.name.replace('Full Fat', 'Low Fat');
          item.calories = Math.round(item.calories * 0.65);
        } else if (item.name === 'Ghee Masala Dosa') {
          item.name = 'Oats Dosa (Light Ghee)';
          item.calories = Math.round(item.calories * 0.7);
        }
      });
    });
  } else if (category === 'Underweight') {
    // Enrich with calorie-dense healthy additions
    customDiet.forEach(meal => {
      if (meal.meal === 'Breakfast' || meal.meal === 'Evening Snack') {
        const hasNuts = meal.items.some(item => item.allergens.includes('nuts'));
        if (!hasNuts) {
          meal.items.push({ name: 'Mixed Seeds (Pumpkin/Sunflower)', baseQty: 15, unit: 'g', calories: 85, allergens: [] });
        }
      }
    });
  }

  return customDiet;
}

// POST endpoint: User Registration
app.post('/api/register', (req, res) => {
  const { name, username, password } = req.body;
  if (!name || !username || !password) {
    return res.status(400).json({ error: 'Please enter name, username, and password.' });
  }
  const result = db.createUser(name, username, password);
  if (result.error) {
    return res.status(400).json({ error: result.error });
  }
  res.json(result);
});

// POST endpoint: User Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Please enter username and password.' });
  }
  const user = db.authenticateUser(username, password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }
  res.json({ success: true, user });
});

// POST endpoint: Save Calculation Record
app.post('/api/save-record', (req, res) => {
  const { userId, record } = req.body;
  if (!userId || !record) {
    return res.status(400).json({ error: 'Missing userId or calculation details.' });
  }
  const saved = db.saveRecord(userId, record);
  res.json({ success: true, record: saved });
});

// GET endpoint: Retrieve History
app.get('/api/history', (req, res) => {
  const { userId } = req.query;
  if (!userId) {
    return res.status(400).json({ error: 'Missing query parameter: userId' });
  }
  const history = db.getHistory(userId);
  res.json({ success: true, history });
});

// POST endpoint: Generate Health, Diet and Exercise Plan
app.post('/api/generate-plan', async (req, res) => {
  const {
    weight,
    height,
    age,
    gender,
    activity,
    goal,
    region,
    pregnant,
    pregnancyMonth,
    allergies,
    dietPref // dietary preference: veg, eggitarian, nonveg
  } = req.body;

  // Validate fields
  if (!weight || !height || !age || !gender || !activity || !goal || !region) {
    return res.status(400).json({ error: 'Missing profile parameters. Please ensure all fields are filled.' });
  }

  const weightKg = parseFloat(weight);
  const heightCm = parseFloat(height);
  const ageYears = parseInt(age);
  const isFemale = gender === 'female';
  const isPregnant = pregnant === true && isFemale;

  // 1. Calculate BMI
  const heightM = heightCm / 100;
  const bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));

  // 2. BMI Category
  let category = 'Normal';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';

  // 3. BMR (Mifflin-St Jeor)
  let bmr = 0;
  if (gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears - 161;
  }
  bmr = Math.round(bmr);

  // 4. TDEE
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725
  };
  const multiplier = activityMultipliers[activity] || 1.2;
  let tdee = Math.round(bmr * multiplier);

  // 5. Pregnancy adjustment
  let pregCalories = 0;
  if (isPregnant && pregnancyMonth) {
    const month = parseInt(pregnancyMonth);
    if (month >= 1 && month <= 3) pregCalories = 100;
    else if (month >= 4 && month <= 6) pregCalories = 340;
    else if (month >= 7 && month <= 9) pregCalories = 450;
  }
  tdee += pregCalories;

  // 6. Adjust for Goals
  let targetCalories = tdee;
  if (!isPregnant) {
    if (goal === 'lose') {
      targetCalories = tdee - 500;
      // Cap at safe minimums
      const minCalories = isFemale ? 1200 : 1500;
      if (targetCalories < minCalories) targetCalories = minCalories;
    } else if (goal === 'gain') {
      targetCalories = tdee + 500;
    }
  }
  targetCalories = Math.round(targetCalories);

  // 7. Get Region-Specific Diet & Apply Portion Scaling + Allergen Substitutions
  const regionData = regionalDiets[region] || regionalDiets['North Indian'];
  const rawBaseDiet = regionData[goal] || regionData['maintain'];
  
  // Apply dynamic diet customization based on BMI category and target calorie budget
  const baseDiet = customizeDiet(rawBaseDiet, category, targetCalories, goal);

  // Calorie scaling ratio (relative to baseline calories in the customized menu)
  const baseCalories = baseDiet.reduce((sum, meal) => {
    return sum + meal.items.reduce((mSum, item) => mSum + item.calories, 0);
  }, 0) || 2000;

  const scaleFactor = targetCalories / baseCalories;
  const processedDiet = [];
  const substitutionLogs = [];

  for (const mealBlock of baseDiet) {
    const mealName = mealBlock.meal;
    const mealItems = [];

    for (const item of mealBlock.items) {
      let itemName = item.name;
      let baseQty = item.baseQty;
      let baseCal = item.calories;
      let wasSubstituted = false;
      let reason = '';

      // 1. Dietary Preference Substitutions (Vegetarian / Eggitarian)
      if (dietPref === 'veg') {
        if (vegSubstitutions.nonVeg[item.name]) {
          const originalName = item.name;
          itemName = vegSubstitutions.nonVeg[item.name];
          wasSubstituted = true;
          reason = `Replaced non-veg ${originalName} with ${itemName} for Vegetarian preference.`;
          substitutionLogs.push(reason);
        } else if (vegSubstitutions.egg[item.name]) {
          const originalName = item.name;
          itemName = vegSubstitutions.egg[item.name];
          wasSubstituted = true;
          reason = `Replaced egg-based ${originalName} with ${itemName} for Vegetarian preference.`;
          substitutionLogs.push(reason);
        }
      } else if (dietPref === 'eggtarian') {
        if (eggtarianSubstitutions[item.name]) {
          const originalName = item.name;
          itemName = eggtarianSubstitutions[item.name];
          wasSubstituted = true;
          reason = `Replaced non-veg ${originalName} with ${itemName} for Eggitarian preference.`;
          substitutionLogs.push(reason);
        } else if (vegSubstitutions.nonVeg[item.name]) {
          const originalName = item.name;
          itemName = vegSubstitutions.nonVeg[item.name];
          wasSubstituted = true;
          reason = `Replaced non-veg ${originalName} with ${itemName} for Eggitarian preference.`;
          substitutionLogs.push(reason);
        }
      }

      // Calculate scaled and rounded quantity
      let rawQty = baseQty * scaleFactor;
      let scaledQty = roundQuantity(rawQty, item.unit);
      
      // Calculate calories based on base calorie density and the rounded quantity
      let calDensity = baseCal / baseQty;
      let itemCalories = Math.round(scaledQty * calDensity);

      // 2. Allergy Substitutions (runs on the final itemName and checks user allergies)
      if (allergies && Array.isArray(allergies)) {
        for (const userAllergen of allergies) {
          const userAllergenLower = userAllergen.toLowerCase();
          
          // Check if item contains the allergen (either originally, or by substitution)
          let hasAllergen = item.allergens.includes(userAllergenLower);
          if (itemName.toLowerCase().includes('paneer') && userAllergenLower === 'dairy') {
            hasAllergen = true;
          }
          if (itemName.toLowerCase().includes('egg') && userAllergenLower === 'egg') {
            hasAllergen = true;
          }
          if (itemName.toLowerCase().includes('milk') && userAllergenLower === 'dairy') {
            hasAllergen = true;
          }

          if (hasAllergen) {
            const subDict = allergySubstitutions[userAllergenLower];
            let matchedSub = null;
            if (subDict) {
              if (subDict[itemName]) {
                matchedSub = subDict[itemName];
              } else if (subDict[item.name]) {
                matchedSub = subDict[item.name];
              } else {
                // Fallbacks
                if (userAllergenLower === 'dairy' && itemName.toLowerCase().includes('paneer')) {
                  matchedSub = 'Tofu (Soy)';
                }
              }
            }

            if (matchedSub) {
              const prevName = itemName;
              itemName = matchedSub;
              wasSubstituted = true;
              reason = `Replaced ${prevName} with ${itemName} due to ${userAllergen} allergy.`;
              substitutionLogs.push(reason);
              break; // finished substituting this item
            }
          }
        }
      }

      mealItems.push({
        name: itemName,
        quantity: scaledQty,
        unit: item.unit,
        calories: itemCalories,
        substituted: wasSubstituted,
        reason: reason
      });
    }

    processedDiet.push({
      meal: mealName,
      items: mealItems
    });
  }

  // 8. Exercise Plan Selection
  let exercisePlan = exercisePlans.normal;
  if (isPregnant) {
    exercisePlan = exercisePlans.pregnant;
  } else if (category === 'Underweight') {
    exercisePlan = exercisePlans.underweight;
  } else if (category === 'Overweight' || category === 'Obese') {
    exercisePlan = exercisePlans.overweight;
  }

  // Return full report JSON
  res.json({
    bmi,
    category,
    bmr,
    tdee,
    targetCalories,
    goal,
    region,
    isPregnant,
    pregnancyMonth,
    dietPref,
    dietPlan: processedDiet,
    exercisePlan,
    substitutions: substitutionLogs
  });
});

app.listen(PORT, () => {
  console.log(`BMI Buddy Server running on http://localhost:${PORT}`);
});
