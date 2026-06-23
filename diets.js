// Shared Diet & Exercise Database for BMI Buddy
// Used by server.js (Node.js CommonJS) and dashboard.html (Browser Global script)

const allergySubstitutions = {
  dairy: {
    'Paneer': 'Tofu (Soy)',
    'Paneer paratha': 'Tofu Paratha',
    'Stuffed Paneer Paratha with Ghee': 'Tofu Paratha with Olive Oil',
    'Paneer Butter Masala': 'Soya/Tofu Masala',
    'Cow\'s Milk': 'Soy Milk',
    'Cow\'s Milk with Honey': 'Soy Milk with Honey',
    'Cow\'s Milk with Oats': 'Almond Milk with Oats',
    'Curd': 'Vegan Almond Yogurt',
    'Plain Curd': 'Vegan Almond Yogurt',
    'Plain Curd (Full Fat)': 'Vegan Coconut Yogurt',
    'Greek Yogurt': 'Coconut Yogurt',
    'Whey Protein Shake': 'Plant Soy Protein Shake',
    'Feta Cheese': 'Vegan Tofu Feta',
    'Labneh (Strained Yogurt)': 'Hummus Dip',
    'Greek Salad with Feta Cheese': 'Greek Salad with Olive Oil and Avocado',
    'Cucumber Raita': 'Cucumber Mint Dip in Water',
    'Buttermilk': 'Coconut Water',
    'Butter': 'Olive Oil',
    'Cheese': 'Vegan Cashew Cheese',
    'Cheese dressing': 'Olive Oil & Lemon Dressing'
  },
  gluten: {
    'Wheat Roti': 'Gluten-Free Ragi/Jowar Roti',
    'Chapati': 'Gluten-Free Millet Roti',
    'Paneer paratha': 'Gluten-Free Oats Paratha',
    'Stuffed Paneer Paratha with Ghee': 'Gluten-Free Rice Flour Paratha',
    'Oats': 'Gluten-Free Oats',
    'Oats Paneer Cheela': 'Besan (Chickpea) Paneer Cheela',
    'Semolina Upma': 'Rice/Quinoa Upma',
    'Brown Bread': 'Gluten-Free Bread',
    'Whole Wheat Pita': 'Gluten-Free Pita',
    'Whole Wheat Pasta': 'Chickpea/Rice Pasta',
    'Tabbouleh Salad': 'Quinoa Tabbouleh Salad',
    'Soba Noodles': 'Rice Noodles'
  },
  nuts: {
    'Almonds': 'Sunflower Seeds',
    'Walnuts': 'Pumpkin Seeds',
    'Peanut Butter': 'Sunflower Seed Butter',
    'Banana Shake with Peanut Butter': 'Banana Shake with Sunflower Seed Butter',
    'Banana Smoothie with Honey & Cashews': 'Banana Smoothie with Honey & Pumpkin Seeds',
    'Cashews': 'Melon Seeds (Magajtari)',
    'Pistachios': 'Chia Seeds',
    'Mixed Notes': 'Mixed Seeds (Pumpkin/Sunflower)'
  },
  soy: {
    'Tofu': 'Paneer (or Chickpea Tempeh)',
    'Soy Milk': 'Almond Milk',
    'Soy Sauce': 'Coconut Aminos',
    'Edamame': 'Green Peas',
    'Soya Chunks Stir-Fry': 'Chickpea Veggie Stir-Fry'
  },
  egg: {
    'Boiled Egg': 'Paneer Bhurji / Tofu Scramble',
    'Boiled Egg Whites': 'Tofu Scramble',
    'Omelet': 'Chickpea Flour (Besan) Chilla',
    'Eggs': 'Tofu or Paneer Scramble',
    'Shakshuka (Eggs poached in Tomato Sauce)': 'Tofu Shakshuka (Tofu cubed in Tomato Sauce)'
  }
};

const vegSubstitutions = {
  nonVeg: {
    'Grilled Chicken Breast': 'Grilled Paneer / Tofu',
    'Steamed White Fish': 'Steamed Tofu / Paneer Tikka',
    'Steamed White Fish (Cod/Sea Bass)': 'Steamed Silken Tofu with Ginger Soy',
    'Grilled Salmon': 'Pan-Seared Herb Tofu / Paneer',
    'Lean Beef Steak (or Grilled Tofu)': 'Grilled Tofu / Chickpea Tempeh Steak',
    'Grilled Chicken shish tawook': 'Grilled Paneer shish tawook',
    'Chicken Shawarma plate (grilled)': 'Soya Chaap / Paneer Shawarma plate',
    'Grilled Kofta (Lamb/Beef or Soy Keema)': 'Soya Keema / Grilled Veg Kofta',
    'Grilled Kofta (Lamb/Beef)': 'Soya/Paneer Kofta',
    'Steamed Pork/Chicken Dumplings': 'Steamed Veg / Tofu Dumplings',
    'Fish Curry (or Paneer Curry)': 'Paneer Butter Masala / Mushroom Curry',
    'Fish Curry': 'Paneer/Mushroom Curry',
    'Chicken Shawarma plate': 'Paneer Shawarma plate',
    'Butter Chicken': 'Paneer Butter Masala',
    'Chicken Curry': 'Paneer/Mushroom Curry'
  },
  egg: {
    'Boiled Egg': 'Paneer Bhurji / Sprouts Salad',
    'Boiled Egg Whites': 'Tofu Scramble / Moong Sprouts',
    'Omelet': 'Besan (Chickpea) Chilla',
    'Eggs': 'Tofu or Paneer Scramble',
    'Shakshuka (Eggs poached in Tomato Sauce)': 'Tofu Shakshuka (Tofu cubed in Tomato Sauce)'
  }
};

const eggtarianSubstitutions = {
  // North Indian
  'Grilled Chicken Breast': 'Egg White Omelet (4 Eggs)',
  'Butter Chicken': 'Egg Butter Masala (3 Eggs)',
  'Chicken Curry': 'Egg Curry (3 Eggs)',
  
  // South Indian
  'Fish Curry': 'Egg Masala Curry (3 Eggs)',
  
  // Mediterranean
  'Steamed White Fish': 'Egg Scramble (3 Eggs)',
  'Grilled Salmon': 'Whole Egg Omelet (3 Eggs)',
  'Steamed White Fish (Cod/Sea Bass)': 'Egg White Scramble (4 Eggs)',
  
  // Western
  'Lean Beef Steak (or Grilled Tofu)': 'Egg & Cheese Omelet (3 Eggs)',
  'Lean Beef Steak': 'Egg & Cheese Omelet (3 Eggs)',
  
  // East Asian
  'Steamed Pork/Chicken Dumplings': 'Steamed Egg & Veg Dumplings (6 pcs)',
  
  // Middle Eastern
  'Grilled Chicken shish tawook': 'Egg Shakshuka (2 Eggs)',
  'Chicken Shawarma plate (grilled)': 'Egg Bhurji Shawarma plate',
  'Chicken Shawarma plate': 'Egg Bhurji Shawarma plate',
  'Grilled Kofta (Lamb/Beef or Soy Keema)': 'Egg Keema Curry',
  'Grilled Kofta (Lamb/Beef)': 'Egg Keema Curry'
};

const regionalDiets = {
  'North Indian': {
    lose: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Almonds', baseQty: 8, unit: 'g', calories: 48, allergens: ['nuts'] },
          { name: 'Warm Lemon Water', baseQty: 1, unit: 'glass', calories: 5, allergens: [] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Oats Paneer Cheela', baseQty: 2, unit: 'pcs', calories: 280, allergens: ['dairy'] },
          { name: 'Mint Chutney', baseQty: 30, unit: 'g', calories: 15, allergens: [] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Wheat Roti', baseQty: 1.5, unit: 'pcs', calories: 120, allergens: ['gluten'] },
          { name: 'Dal Tadka', baseQty: 150, unit: 'g', calories: 160, allergens: [] },
          { name: 'Grilled Chicken Breast', baseQty: 100, unit: 'g', calories: 150, allergens: [] },
          { name: 'Cucumber Salad', baseQty: 100, unit: 'g', calories: 20, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Roasted Chana', baseQty: 30, unit: 'g', calories: 100, allergens: [] },
          { name: 'Green Tea', baseQty: 1, unit: 'cup', calories: 5, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Mixed Vegetable Soup', baseQty: 200, unit: 'ml', calories: 80, allergens: [] },
          { name: 'Paneer', baseQty: 120, unit: 'g', calories: 220, allergens: ['dairy'] }
        ]
      }
    ],
    gain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Almonds', baseQty: 15, unit: 'g', calories: 90, allergens: ['nuts'] },
          { name: 'Cow\'s Milk with Honey', baseQty: 250, unit: 'ml', calories: 180, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Stuffed Paneer Paratha with Ghee', baseQty: 3, unit: 'pcs', calories: 580, allergens: ['dairy', 'gluten'] },
          { name: 'Plain Curd (Full Fat)', baseQty: 200, unit: 'g', calories: 150, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Wheat Roti', baseQty: 3, unit: 'pcs', calories: 240, allergens: ['gluten'] },
          { name: 'Jeera Rice', baseQty: 150, unit: 'g', calories: 210, allergens: [] },
          { name: 'Butter Chicken', baseQty: 150, unit: 'g', calories: 340, allergens: ['dairy'] },
          { name: 'Cucumber Raita', baseQty: 100, unit: 'g', calories: 90, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Banana Shake with Peanut Butter', baseQty: 300, unit: 'ml', calories: 380, allergens: ['dairy', 'nuts'] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Wheat Roti', baseQty: 2, unit: 'pcs', calories: 160, allergens: ['gluten'] },
          { name: 'Chicken Curry', baseQty: 150, unit: 'g', calories: 240, allergens: [] },
          { name: 'Boiled Egg', baseQty: 2, unit: 'pcs', calories: 150, allergens: ['egg'] }
        ]
      }
    ],
    maintain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Almonds', baseQty: 10, unit: 'g', calories: 60, allergens: ['nuts'] },
          { name: 'Cow\'s Milk', baseQty: 200, unit: 'ml', calories: 120, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Paneer paratha', baseQty: 2, unit: 'pcs', calories: 350, allergens: ['dairy', 'gluten'] },
          { name: 'Plain Curd', baseQty: 150, unit: 'g', calories: 90, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Wheat Roti', baseQty: 2, unit: 'pcs', calories: 160, allergens: ['gluten'] },
          { name: 'Jeera Rice', baseQty: 100, unit: 'g', calories: 130, allergens: [] },
          { name: 'Dal Tadka', baseQty: 150, unit: 'g', calories: 180, allergens: [] },
          { name: 'Mix Veg Sabji', baseQty: 150, unit: 'g', calories: 120, allergens: [] },
          { name: 'Green Salad', baseQty: 100, unit: 'g', calories: 30, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Roasted Chana', baseQty: 50, unit: 'g', calories: 160, allergens: [] },
          { name: 'Green Tea', baseQty: 1, unit: 'cup', calories: 5, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Wheat Roti', baseQty: 2, unit: 'pcs', calories: 160, allergens: ['gluten'] },
          { name: 'Butter Chicken', baseQty: 150, unit: 'g', calories: 320, allergens: ['dairy'] },
          { name: 'Cucumber Raita', baseQty: 100, unit: 'g', calories: 65, allergens: ['dairy'] }
        ]
      }
    ]
  },
  'South Indian': {
    lose: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Walnuts', baseQty: 8, unit: 'g', calories: 52, allergens: ['nuts'] },
          { name: 'Warm water with lemon', baseQty: 1, unit: 'glass', calories: 5, allergens: [] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Oats Idli', baseQty: 2, unit: 'pcs', calories: 160, allergens: [] },
          { name: 'Sambar', baseQty: 150, unit: 'ml', calories: 95, allergens: [] },
          { name: 'Curd', baseQty: 100, unit: 'g', calories: 60, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Brown Rice', baseQty: 100, unit: 'g', calories: 110, allergens: [] },
          { name: 'Rasam', baseQty: 150, unit: 'ml', calories: 70, allergens: [] },
          { name: 'Boiled Egg Whites', baseQty: 3, unit: 'pcs', calories: 50, allergens: ['egg'] },
          { name: 'Buttermilk', baseQty: 200, unit: 'ml', calories: 60, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Sprouted Moong Chaat', baseQty: 100, unit: 'g', calories: 120, allergens: [] },
          { name: 'Green Tea', baseQty: 1, unit: 'cup', calories: 5, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Ragi Dosa', baseQty: 1.5, unit: 'pcs', calories: 195, allergens: [] },
          { name: 'Sambar', baseQty: 150, unit: 'ml', calories: 95, allergens: [] }
        ]
      }
    ],
    gain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Walnuts', baseQty: 15, unit: 'g', calories: 98, allergens: ['nuts'] },
          { name: 'Cow\'s Milk with Honey', baseQty: 250, unit: 'ml', calories: 180, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Ghee Masala Dosa', baseQty: 2, unit: 'pcs', calories: 480, allergens: ['dairy'] },
          { name: 'Coconut Chutney', baseQty: 80, unit: 'g', calories: 190, allergens: [] },
          { name: 'Sambar', baseQty: 150, unit: 'ml', calories: 110, allergens: [] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'White Rice', baseQty: 200, unit: 'g', calories: 260, allergens: [] },
          { name: 'Avial (Mixed Veg with Coconut & Curd)', baseQty: 150, unit: 'g', calories: 210, allergens: ['dairy'] },
          { name: 'Fish Curry', baseQty: 150, unit: 'g', calories: 280, allergens: [] },
          { name: 'Buttermilk', baseQty: 200, unit: 'ml', calories: 70, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Banana Smoothie with Honey & Cashews', baseQty: 300, unit: 'ml', calories: 360, allergens: ['dairy', 'nuts'] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Ragi Dosa', baseQty: 2.5, unit: 'pcs', calories: 325, allergens: [] },
          { name: 'Coconut Chutney', baseQty: 50, unit: 'g', calories: 120, allergens: [] },
          { name: 'Boiled Egg', baseQty: 2, unit: 'pcs', calories: 150, allergens: ['egg'] }
        ]
      }
    ],
    maintain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Walnuts', baseQty: 10, unit: 'g', calories: 65, allergens: ['nuts'] },
          { name: 'Cow\'s Milk', baseQty: 200, unit: 'ml', calories: 120, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Idli', baseQty: 3, unit: 'pcs', calories: 240, allergens: [] },
          { name: 'Sambar', baseQty: 150, unit: 'ml', calories: 110, allergens: [] },
          { name: 'Coconut Chutney', baseQty: 50, unit: 'g', calories: 120, allergens: [] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Brown Rice', baseQty: 150, unit: 'g', calories: 170, allergens: [] },
          { name: 'Rasam', baseQty: 100, unit: 'ml', calories: 60, allergens: [] },
          { name: 'Avial (Mixed Veg with Coconut)', baseQty: 150, unit: 'g', calories: 180, allergens: ['dairy'] },
          { name: 'Fish Curry', baseQty: 120, unit: 'g', calories: 220, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Sprouted Moong Chaat', baseQty: 100, unit: 'g', calories: 140, allergens: [] },
          { name: 'Buttermilk', baseQty: 200, unit: 'ml', calories: 70, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Ragi Dosa', baseQty: 2, unit: 'pcs', calories: 260, allergens: [] },
          { name: 'Sambar', baseQty: 150, unit: 'ml', calories: 110, allergens: [] },
          { name: 'Boiled Egg', baseQty: 1, unit: 'pcs', calories: 75, allergens: ['egg'] }
        ]
      }
    ]
  },
  'Mediterranean': {
    lose: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Almonds', baseQty: 10, unit: 'g', calories: 60, allergens: ['nuts'] },
          { name: 'Green Tea', baseQty: 1, unit: 'cup', calories: 5, allergens: [] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Greek Yogurt', baseQty: 150, unit: 'g', calories: 120, allergens: ['dairy'] },
          { name: 'Gluten-Free Oats', baseQty: 30, unit: 'g', calories: 110, allergens: [] },
          { name: 'Honey & Berries', baseQty: 30, unit: 'g', calories: 40, allergens: [] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Grilled Chicken Breast', baseQty: 120, unit: 'g', calories: 190, allergens: [] },
          { name: 'Greek Salad with Feta Cheese', baseQty: 150, unit: 'g', calories: 160, allergens: ['dairy'] },
          { name: 'Hummus', baseQty: 40, unit: 'g', calories: 90, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Carrot and Cucumber sticks', baseQty: 150, unit: 'g', calories: 40, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Steamed White Fish', baseQty: 150, unit: 'g', calories: 170, allergens: [] },
          { name: 'Roasted Broccoli & Asparagus', baseQty: 150, unit: 'g', calories: 90, allergens: [] }
        ]
      }
    ],
    gain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Almonds', baseQty: 20, unit: 'g', calories: 120, allergens: ['nuts'] },
          { name: 'Dates', baseQty: 3, unit: 'pcs', calories: 80, allergens: [] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Greek Yogurt', baseQty: 200, unit: 'g', calories: 180, allergens: ['dairy'] },
          { name: 'Gluten-Free Oats', baseQty: 60, unit: 'g', calories: 220, allergens: [] },
          { name: 'Walnuts', baseQty: 15, unit: 'g', calories: 95, allergens: ['nuts'] },
          { name: 'Honey & Berries', baseQty: 50, unit: 'g', calories: 60, allergens: [] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Whole Wheat Pita', baseQty: 2, unit: 'pcs', calories: 270, allergens: ['gluten'] },
          { name: 'Hummus', baseQty: 100, unit: 'g', calories: 220, allergens: [] },
          { name: 'Greek Salad with Feta Cheese', baseQty: 200, unit: 'g', calories: 210, allergens: ['dairy'] },
          { name: 'Grilled Chicken Breast', baseQty: 150, unit: 'g', calories: 240, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Walnuts', baseQty: 20, unit: 'g', calories: 130, allergens: ['nuts'] },
          { name: 'Low fat feta', baseQty: 50, unit: 'g', calories: 100, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Grilled Salmon', baseQty: 180, unit: 'g', calories: 360, allergens: [] },
          { name: 'Quinoa', baseQty: 150, unit: 'g', calories: 180, allergens: [] },
          { name: 'Roasted Broccoli & Asparagus in Butter', baseQty: 150, unit: 'g', calories: 160, allergens: ['dairy'] }
        ]
      }
    ],
    maintain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Almonds', baseQty: 15, unit: 'g', calories: 90, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Greek Yogurt', baseQty: 150, unit: 'g', calories: 130, allergens: ['dairy'] },
          { name: 'Gluten-Free Oats', baseQty: 40, unit: 'g', calories: 150, allergens: [] },
          { name: 'Honey & Berries', baseQty: 50, unit: 'g', calories: 60, allergens: [] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Whole Wheat Pita', baseQty: 1.5, unit: 'pcs', calories: 200, allergens: ['gluten'] },
          { name: 'Hummus', baseQty: 80, unit: 'g', calories: 180, allergens: [] },
          { name: 'Greek Salad with Feta Cheese', baseQty: 200, unit: 'g', calories: 210, allergens: ['dairy'] },
          { name: 'Grilled Chicken Breast', baseQty: 120, unit: 'g', calories: 190, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Carrot and Cucumber sticks', baseQty: 150, unit: 'g', calories: 40, allergens: [] },
          { name: 'Walnuts', baseQty: 10, unit: 'g', calories: 65, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Grilled Salmon', baseQty: 150, unit: 'g', calories: 300, allergens: [] },
          { name: 'Quinoa', baseQty: 120, unit: 'g', calories: 140, allergens: [] },
          { name: 'Roasted Broccoli & Asparagus in Butter', baseQty: 150, unit: 'g', calories: 120, allergens: ['dairy'] }
        ]
      }
    ]
  },
  'Western': {
    lose: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Mixed Nuts', baseQty: 10, unit: 'g', calories: 65, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Boiled Egg Whites', baseQty: 4, unit: 'pcs', calories: 65, allergens: ['egg'] },
          { name: 'Brown Bread', baseQty: 1, unit: 'slice', calories: 80, allergens: ['gluten'] },
          { name: 'Avocado', baseQty: 30, unit: 'g', calories: 50, allergens: [] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Grilled Chicken Breast', baseQty: 150, unit: 'g', calories: 235, allergens: [] },
          { name: 'Steamed Broccoli', baseQty: 150, unit: 'g', calories: 50, allergens: [] },
          { name: 'Sweet Potato', baseQty: 80, unit: 'g', calories: 75, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Whey Protein Shake', baseQty: 1, unit: 'scoop', calories: 120, allergens: ['dairy'] },
          { name: 'Apple', baseQty: 120, unit: 'g', calories: 60, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Baked Tofu', baseQty: 150, unit: 'g', calories: 140, allergens: ['soy'] },
          { name: 'Mixed Garden Salad', baseQty: 200, unit: 'g', calories: 50, allergens: [] }
        ]
      }
    ],
    gain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Mixed Nuts', baseQty: 25, unit: 'g', calories: 160, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Eggs', baseQty: 3, unit: 'pcs', calories: 225, allergens: ['egg'] },
          { name: 'Brown Bread', baseQty: 3, unit: 'slices', calories: 240, allergens: ['gluten'] },
          { name: 'Avocado', baseQty: 80, unit: 'g', calories: 130, allergens: [] },
          { name: 'Peanut Butter', baseQty: 20, unit: 'g', calories: 120, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Grilled Chicken Breast', baseQty: 200, unit: 'g', calories: 310, allergens: [] },
          { name: 'Sweet Potato mash', baseQty: 250, unit: 'g', calories: 230, allergens: [] },
          { name: 'Steamed Asparagus', baseQty: 100, unit: 'g', calories: 30, allergens: [] },
          { name: 'Olive Oil dressing', baseQty: 15, unit: 'ml', calories: 135, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Whey Protein Shake', baseQty: 1.5, unit: 'scoops', calories: 180, allergens: ['dairy'] },
          { name: 'Apple slices with Peanut Butter', baseQty: 120, unit: 'g', calories: 210, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Lean Beef Steak (or Grilled Tofu)', baseQty: 200, unit: 'g', calories: 380, allergens: ['soy'] },
          { name: 'Brown Rice', baseQty: 150, unit: 'g', calories: 165, allergens: [] },
          { name: 'Mixed Garden Salad', baseQty: 150, unit: 'g', calories: 40, allergens: [] },
          { name: 'Cheese dressing', baseQty: 40, unit: 'g', calories: 150, allergens: ['dairy'] }
        ]
      }
    ],
    maintain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Mixed Nuts', baseQty: 15, unit: 'g', calories: 95, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Eggs', baseQty: 2, unit: 'pcs', calories: 150, allergens: ['egg'] },
          { name: 'Brown Bread', baseQty: 2, unit: 'slices', calories: 160, allergens: ['gluten'] },
          { name: 'Avocado', baseQty: 50, unit: 'g', calories: 80, allergens: [] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Grilled Chicken Breast', baseQty: 150, unit: 'g', calories: 235, allergens: [] },
          { name: 'Sweet Potato mash', baseQty: 150, unit: 'g', calories: 140, allergens: [] },
          { name: 'Steamed Asparagus', baseQty: 100, unit: 'g', calories: 30, allergens: [] },
          { name: 'Olive Oil dressing', baseQty: 10, unit: 'ml', calories: 90, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Whey Protein Shake', baseQty: 1, unit: 'scoop', calories: 120, allergens: ['dairy'] },
          { name: 'Apple slices with Peanut Butter', baseQty: 120, unit: 'g', calories: 150, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Lean Beef Steak (or Grilled Tofu)', baseQty: 150, unit: 'g', calories: 290, allergens: ['soy'] },
          { name: 'Brown Rice', baseQty: 100, unit: 'g', calories: 110, allergens: [] },
          { name: 'Mixed Garden Salad', baseQty: 150, unit: 'g', calories: 40, allergens: [] },
          { name: 'Cheese dressing', baseQty: 30, unit: 'g', calories: 110, allergens: ['dairy'] }
        ]
      }
    ]
  },
  'East Asian': {
    lose: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Green Tea', baseQty: 1, unit: 'cup', calories: 5, allergens: [] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Steaped Rice Rolls (Cheong Fun)', baseQty: 100, unit: 'g', calories: 150, allergens: [] },
          { name: 'Soy Milk', baseQty: 200, unit: 'ml', calories: 80, allergens: ['soy'] },
          { name: 'Boiled Egg', baseQty: 1, unit: 'pcs', calories: 75, allergens: ['egg'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Steamed Jasmine Rice', baseQty: 100, unit: 'g', calories: 130, allergens: [] },
          { name: 'Steamed Tofu', baseQty: 150, unit: 'g', calories: 110, allergens: ['soy'] },
          { name: 'Stir-fried Pak Choi (Bok Choy)', baseQty: 150, unit: 'g', calories: 60, allergens: [] },
          { name: 'Soy Sauce & Ginger dip', baseQty: 10, unit: 'ml', calories: 12, allergens: ['soy'] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Green Peas', baseQty: 100, unit: 'g', calories: 80, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Steamed White Fish (Cod/Sea Bass)', baseQty: 150, unit: 'g', calories: 180, allergens: [] },
          { name: 'Miso Soup', baseQty: 150, unit: 'ml', calories: 45, allergens: ['soy'] },
          { name: 'Stir-fried Pak Choi (Bok Choy)', baseQty: 100, unit: 'g', calories: 40, allergens: [] }
        ]
      }
    ],
    gain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Green Tea', baseQty: 1, unit: 'cup', calories: 5, allergens: [] },
          { name: 'Roasted Pumpkin Seeds', baseQty: 30, unit: 'g', calories: 170, allergens: [] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Steamed Pork/Chicken Dumplings', baseQty: 6, unit: 'pcs', calories: 360, allergens: ['gluten'] },
          { name: 'Soy Milk', baseQty: 250, unit: 'ml', calories: 100, allergens: ['soy'] },
          { name: 'Boiled Egg', baseQty: 2, unit: 'pcs', calories: 150, allergens: ['egg'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Steamed Jasmine Rice', baseQty: 200, unit: 'g', calories: 260, allergens: [] },
          { name: 'Stir-Fried Tofu with Mixed Vegetables', baseQty: 250, unit: 'g', calories: 280, allergens: ['soy'] },
          { name: 'Soy Sauce & Ginger dip', baseQty: 30, unit: 'ml', calories: 35, allergens: ['soy'] },
          { name: 'Miso Soup', baseQty: 200, unit: 'ml', calories: 60, allergens: ['soy'] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Edamame', baseQty: 150, unit: 'g', calories: 180, allergens: ['soy'] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Steamed White Fish (Cod/Sea Bass)', baseQty: 180, unit: 'g', calories: 220, allergens: [] },
          { name: 'Soba Noodles', baseQty: 200, unit: 'g', calories: 250, allergens: ['gluten'] },
          { name: 'Stir-fried Pak Choi (Bok Choy)', baseQty: 150, unit: 'g', calories: 60, allergens: [] }
        ]
      }
    ],
    maintain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Green Tea', baseQty: 1, unit: 'cup', calories: 5, allergens: [] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Steamed Rice Rolls (Cheong Fun)', baseQty: 120, unit: 'g', calories: 180, allergens: [] },
          { name: 'Soy Milk', baseQty: 250, unit: 'ml', calories: 100, allergens: ['soy'] },
          { name: 'Boiled Egg', baseQty: 1, unit: 'pcs', calories: 75, allergens: ['egg'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Steamed Jasmine Rice', baseQty: 150, unit: 'g', calories: 200, allergens: [] },
          { name: 'Stir-Fried Tofu with Mixed Vegetables', baseQty: 200, unit: 'g', calories: 220, allergens: ['soy'] },
          { name: 'Soy Sauce & Ginger dip', baseQty: 20, unit: 'ml', calories: 25, allergens: ['soy'] },
          { name: 'Miso Soup', baseQty: 150, unit: 'ml', calories: 45, allergens: ['soy'] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Edamame', baseQty: 100, unit: 'g', calories: 120, allergens: ['soy'] },
          { name: 'Roasted Pumpkin Seeds', baseQty: 15, unit: 'g', calories: 85, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Steamed White Fish (Cod/Sea Bass)', baseQty: 150, unit: 'g', calories: 180, allergens: [] },
          { name: 'Stir-fried Pak Choi (Bok Choy)', baseQty: 150, unit: 'g', calories: 60, allergens: [] },
          { name: 'Soba Noodles', baseQty: 150, unit: 'g', calories: 190, allergens: ['gluten'] }
        ]
      }
    ]
  },
  'Middle Eastern': {
    lose: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Dates', baseQty: 2, unit: 'pcs', calories: 55, allergens: [] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Shakshuka (Eggs poached in Tomato Sauce)', baseQty: 150, unit: 'g', calories: 165, allergens: ['egg'] },
          { name: 'Whole Wheat Pita', baseQty: 0.5, unit: 'pcs', calories: 70, allergens: ['gluten'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Grilled Chicken shish tawook', baseQty: 150, unit: 'g', calories: 220, allergens: [] },
          { name: 'Tabbouleh Salad', baseQty: 150, unit: 'g', calories: 130, allergens: ['gluten'] },
          { name: 'Hummus', baseQty: 30, unit: 'g', calories: 70, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Baba Ganoush (Eggplant dip)', baseQty: 100, unit: 'g', calories: 110, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Lentil Soup', baseQty: 200, unit: 'ml', calories: 150, allergens: [] },
          { name: 'Cucumber Yogurt Salad', baseQty: 150, unit: 'g', calories: 95, allergens: ['dairy'] }
        ]
      }
    ],
    gain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Dates', baseQty: 4, unit: 'pcs', calories: 110, allergens: [] },
          { name: 'Almonds', baseQty: 15, unit: 'g', calories: 90, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Shakshuka (Eggs poached in Tomato Sauce)', baseQty: 250, unit: 'g', calories: 275, allergens: ['egg'] },
          { name: 'Whole Wheat Pita', baseQty: 2, unit: 'pcs', calories: 280, allergens: ['gluten'] },
          { name: 'Labneh (Strained Yogurt)', baseQty: 80, unit: 'g', calories: 145, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Chicken Shawarma plate (grilled)', baseQty: 200, unit: 'g', calories: 375, allergens: [] },
          { name: 'Tabbouleh Salad', baseQty: 150, unit: 'g', calories: 130, allergens: ['gluten'] },
          { name: 'Tahini sauce', baseQty: 40, unit: 'ml', calories: 225, allergens: [] },
          { name: 'Hummus', baseQty: 80, unit: 'g', calories: 185, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Baba Ganoush (Eggplant dip)', baseQty: 150, unit: 'g', calories: 165, allergens: [] },
          { name: 'Gluten-Free Oats crackers', baseQty: 50, unit: 'g', calories: 200, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Grilled Kofta (Lamb/Beef or Soy Keema)', baseQty: 200, unit: 'g', calories: 410, allergens: ['soy'] },
          { name: 'Lentil Soup', baseQty: 200, unit: 'ml', calories: 150, allergens: [] },
          { name: 'Hummus', baseQty: 60, unit: 'g', calories: 138, allergens: [] }
        ]
      }
    ],
    maintain: [
      {
        meal: 'Early Morning',
        items: [
          { name: 'Dates', baseQty: 3, unit: 'pcs', calories: 80, allergens: [] },
          { name: 'Almonds', baseQty: 10, unit: 'g', calories: 60, allergens: ['nuts'] }
        ]
      },
      {
        meal: 'Breakfast',
        items: [
          { name: 'Shakshuka (Eggs poached in Tomato Sauce)', baseQty: 200, unit: 'g', calories: 220, allergens: ['egg'] },
          { name: 'Whole Wheat Pita', baseQty: 1, unit: 'pcs', calories: 140, allergens: ['gluten'] },
          { name: 'Labneh (Strained Yogurt)', baseQty: 50, unit: 'g', calories: 90, allergens: ['dairy'] }
        ]
      },
      {
        meal: 'Lunch',
        items: [
          { name: 'Chicken Shawarma plate (grilled)', baseQty: 150, unit: 'g', calories: 280, allergens: [] },
          { name: 'Tabbouleh Salad', baseQty: 150, unit: 'g', calories: 130, allergens: ['gluten'] },
          { name: 'Tahini sauce', baseQty: 30, unit: 'ml', calories: 170, allergens: [] }
        ]
      },
      {
        meal: 'Evening Snack',
        items: [
          { name: 'Baba Ganoush (Eggplant dip)', baseQty: 100, unit: 'g', calories: 110, allergens: [] },
          { name: 'Gluten-Free Oats crackers', baseQty: 30, unit: 'g', calories: 120, allergens: [] }
        ]
      },
      {
        meal: 'Dinner',
        items: [
          { name: 'Grilled Kofta (Lamb/Beef or Soy Keema)', baseQty: 150, unit: 'g', calories: 310, allergens: ['soy'] },
          { name: 'Lentil Soup', baseQty: 200, unit: 'ml', calories: 150, allergens: [] },
          { name: 'Hummus', baseQty: 50, unit: 'g', calories: 115, allergens: [] }
        ]
      }
    ]
  }
};

const exercisePlans = {
  pregnant: {
    title: '🤰 Safe Pregnancy Exercise Plan',
    routines: [
      { name: 'Daily Brisk Walking', details: '20–30 mins. Keep a pace where you can talk comfortably without gasping.' },
      { name: 'Prenatal Yoga & Stretching', details: 'Butterfly pose, cat-cow stretch, child\'s pose. Focuses on hip opening and pelvic alignment.' },
      { name: 'Pelvic Floor Strengthening', details: 'Kegel exercises (3 sets of 10 daily) to support labor recovery.' },
      { name: 'Deep Diaphragmatic Breathing', details: '5–10 mins daily for stress control and core pressure management.' },
      { name: 'Avoid', details: 'No heavy lifts, HIIT, contact sports, or lying flat on your back after the first trimester.' }
    ]
  },
  underweight: {
    title: '💪 Muscle & Strength Focused Exercise Plan',
    routines: [
      { name: 'Compound Resistance Training', details: '3–4 days/week. Focus on Squats, Deadlifts, Overhead Press, and Dumbbell Rows.' },
      { name: 'Hypertrophy Sets', details: '3 sets of 8–12 repetitions with moderate-heavy weights, increasing weight gradually.' },
      { name: 'Minimal Cardio', details: 'Limit cardio to 10–15 mins warm-up walk/cycle. Save energy to build muscle tissue.' },
      { name: 'Post-Workout Shake', details: 'Consume protein + carbs (e.g. banana shake or whey/tofu shake) within 45 mins.' },
      { name: 'Rest Days', details: 'At least 2–3 full rest days per week to allow muscles to repair and grow.' }
    ]
  },
  normal: {
    title: '🏋 Balanced Fitness & Cardiovascular Health Plan',
    routines: [
      { name: 'Mixed Cardio Workouts', details: '150 mins/week. Cycling, jogging, swimming, or active dancing.' },
      { name: 'Functional Strength Training', details: '2–3 days/week. Bodyweight routines (pushups, lunges, planks) or light dumbbells.' },
      { name: 'Flexibility & Yoga Flow', details: 'Surya Namaskar, full-body stretches, and balance training for joint health.' },
      { name: 'HIIT/Circuit Training', details: '1 session/week. 20-min high-intensity intervals to improve conditioning.' },
      { name: 'Daily Steps', details: 'Aim for 8,000–10,000 active steps daily.' }
    ]
  },
  overweight: {
    title: '🏃 Caloric Deficit & Fat Loss Exercise Plan',
    routines: [
      { name: 'Brisk Walking or Low-Impact Cardio', details: '45–60 mins daily. Easy on joints, great for steady fat burning.' },
      { name: 'High Intensity Interval Training (HIIT)', details: '2 days/week. Short bursts of effort (e.g. 30s fast, 60s slow) to spike metabolism.' },
      { name: 'Resistance Training for Met-Rate', details: '3 days/week. Squats, push-ups, and band rows. Keeps muscle mass active while burning fat.' },
      { name: 'Core Activation & Stability', details: 'Planks, bird-dogs, and glute bridges (3 times a week).' },
      { name: 'Habit building', details: 'Consistency is key. Stand up for 5 mins every hour of sitting.' }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    allergySubstitutions,
    vegSubstitutions,
    eggtarianSubstitutions,
    regionalDiets,
    exercisePlans
  };
}
