// Histamin-Datenbank
// Level: 0 = ohne, 1 = niedrig, 2 = mittel, 3 = hoch
// Werte sind orientierende Einschätzungen, keine medizinische Beratung
window.FOODS = [
  // Obst
  { de: "Apfel", en: "Apple", cat: "Obst", catEn: "Fruit", level: 0 },
  { de: "Birne", en: "Pear", cat: "Obst", catEn: "Fruit", level: 0 },
  { de: "Heidelbeere", en: "Blueberry", cat: "Obst", catEn: "Fruit", level: 0 },
  { de: "Mango", en: "Mango", cat: "Obst", catEn: "Fruit", level: 1 },
  { de: "Wassermelone", en: "Watermelon", cat: "Obst", catEn: "Fruit", level: 1 },
  { de: "Banane", en: "Banana", cat: "Obst", catEn: "Fruit", level: 2 },
  { de: "Ananas", en: "Pineapple", cat: "Obst", catEn: "Fruit", level: 2 },
  { de: "Kiwi", en: "Kiwi", cat: "Obst", catEn: "Fruit", level: 2 },
  { de: "Papaya", en: "Papaya", cat: "Obst", catEn: "Fruit", level: 3 },
  { de: "Erdbeere", en: "Strawberry", cat: "Obst", catEn: "Fruit", level: 3 },
  { de: "Himbeere", en: "Raspberry", cat: "Obst", catEn: "Fruit", level: 3 },
  { de: "Orange", en: "Orange", cat: "Obst", catEn: "Fruit", level: 3 },
  { de: "Zitrone", en: "Lemon", cat: "Obst", catEn: "Fruit", level: 3 },
  { de: "Avocado", en: "Avocado", cat: "Obst", catEn: "Fruit", level: 3 },

  // Gemüse
  { de: "Karotte", en: "Carrot", cat: "Gemüse", catEn: "Vegetable", level: 0 },
  { de: "Gurke", en: "Cucumber", cat: "Gemüse", catEn: "Vegetable", level: 0 },
  { de: "Brokkoli", en: "Broccoli", cat: "Gemüse", catEn: "Vegetable", level: 0 },
  { de: "Kartoffel", en: "Potato", cat: "Gemüse", catEn: "Vegetable", level: 0 },
  { de: "Kürbis", en: "Pumpkin", cat: "Gemüse", catEn: "Vegetable", level: 0 },
  { de: "Zucchini", en: "Zucchini", cat: "Gemüse", catEn: "Vegetable", level: 0 },
  { de: "Paprika", en: "Bell Pepper", cat: "Gemüse", catEn: "Vegetable", level: 1 },
  { de: "Rote Bete", en: "Beetroot", cat: "Gemüse", catEn: "Vegetable", level: 1 },
  { de: "Blumenkohl", en: "Cauliflower", cat: "Gemüse", catEn: "Vegetable", level: 1 },
  { de: "Spinat", en: "Spinach", cat: "Gemüse", catEn: "Vegetable", level: 3 },
  { de: "Tomate", en: "Tomato", cat: "Gemüse", catEn: "Vegetable", level: 3 },
  { de: "Aubergine", en: "Eggplant", cat: "Gemüse", catEn: "Vegetable", level: 3 },
  { de: "Sauerkraut", en: "Sauerkraut", cat: "Gemüse", catEn: "Vegetable", level: 3 },

  // Fleisch & Fisch
  { de: "Hähnchenbrust (frisch)", en: "Chicken breast (fresh)", cat: "Fleisch", catEn: "Meat", level: 0 },
  { de: "Rindfleisch (frisch)", en: "Beef (fresh)", cat: "Fleisch", catEn: "Meat", level: 1 },
  { de: "Putenfleisch (frisch)", en: "Turkey (fresh)", cat: "Fleisch", catEn: "Meat", level: 1 },
  { de: "Schweinefleisch (frisch)", en: "Pork (fresh)", cat: "Fleisch", catEn: "Meat", level: 1 },
  { de: "Salami", en: "Salami", cat: "Fleisch", catEn: "Meat", level: 3 },
  { de: "Schinken (luftgetrocknet)", en: "Cured ham", cat: "Fleisch", catEn: "Meat", level: 3 },
  { de: "Speck", en: "Bacon", cat: "Fleisch", catEn: "Meat", level: 3 },
  { de: "Wurst", en: "Sausage", cat: "Fleisch", catEn: "Meat", level: 3 },
  { de: "Lachs (frisch)", en: "Salmon (fresh)", cat: "Fisch", catEn: "Fish", level: 1 },
  { de: "Kabeljau (frisch)", en: "Cod (fresh)", cat: "Fisch", catEn: "Fish", level: 1 },
  { de: "Thunfisch (Dose)", en: "Tuna (canned)", cat: "Fisch", catEn: "Fish", level: 3 },
  { de: "Makrele (geräuchert)", en: "Smoked mackerel", cat: "Fisch", catEn: "Fish", level: 3 },
  { de: "Hering (eingelegt)", en: "Pickled herring", cat: "Fisch", catEn: "Fish", level: 3 },
  { de: "Sardellen", en: "Anchovies", cat: "Fisch", catEn: "Fish", level: 3 },

  // Milchprodukte
  { de: "Frischmilch", en: "Fresh milk", cat: "Milchprodukte", catEn: "Dairy", level: 0 },
  { de: "Frischkäse", en: "Cream cheese", cat: "Milchprodukte", catEn: "Dairy", level: 1 },
  { de: "Mozzarella", en: "Mozzarella", cat: "Milchprodukte", catEn: "Dairy", level: 1 },
  { de: "Butter", en: "Butter", cat: "Milchprodukte", catEn: "Dairy", level: 0 },
  { de: "Sahne", en: "Cream", cat: "Milchprodukte", catEn: "Dairy", level: 0 },
  { de: "Joghurt", en: "Yogurt", cat: "Milchprodukte", catEn: "Dairy", level: 2 },
  { de: "Kefir", en: "Kefir", cat: "Milchprodukte", catEn: "Dairy", level: 3 },
  { de: "Parmesan", en: "Parmesan", cat: "Milchprodukte", catEn: "Dairy", level: 3 },
  { de: "Camembert", en: "Camembert", cat: "Milchprodukte", catEn: "Dairy", level: 3 },
  { de: "Blauschimmelkäse", en: "Blue cheese", cat: "Milchprodukte", catEn: "Dairy", level: 3 },
  { de: "Bergkäse", en: "Mountain cheese", cat: "Milchprodukte", catEn: "Dairy", level: 3 },

  // Getreide & Backwaren
  { de: "Reis", en: "Rice", cat: "Getreide", catEn: "Grains", level: 0 },
  { de: "Haferflocken", en: "Oats", cat: "Getreide", catEn: "Grains", level: 0 },
  { de: "Dinkelbrot", en: "Spelt bread", cat: "Getreide", catEn: "Grains", level: 1 },
  { de: "Roggenbrot", en: "Rye bread", cat: "Getreide", catEn: "Grains", level: 2 },
  { de: "Weizenbrot", en: "Wheat bread", cat: "Getreide", catEn: "Grains", level: 1 },
  { de: "Hirse", en: "Millet", cat: "Getreide", catEn: "Grains", level: 0 },
  { de: "Quinoa", en: "Quinoa", cat: "Getreide", catEn: "Grains", level: 0 },
  { de: "Nudeln (Hartweizen)", en: "Pasta (durum wheat)", cat: "Getreide", catEn: "Grains", level: 0 },

  // Getränke
  { de: "Wasser", en: "Water", cat: "Getränke", catEn: "Drinks", level: 0 },
  { de: "Kräutertee", en: "Herbal tea", cat: "Getränke", catEn: "Drinks", level: 0 },
  { de: "Kaffee", en: "Coffee", cat: "Getränke", catEn: "Drinks", level: 2 },
  { de: "Schwarzer Tee", en: "Black tea", cat: "Getränke", catEn: "Drinks", level: 2 },
  { de: "Grüner Tee", en: "Green tea", cat: "Getränke", catEn: "Drinks", level: 2 },
  { de: "Rotwein", en: "Red wine", cat: "Getränke", catEn: "Drinks", level: 3 },
  { de: "Weißwein", en: "White wine", cat: "Getränke", catEn: "Drinks", level: 3 },
  { de: "Bier", en: "Beer", cat: "Getränke", catEn: "Drinks", level: 3 },
  { de: "Champagner", en: "Champagne", cat: "Getränke", catEn: "Drinks", level: 3 },
  { de: "Orangensaft", en: "Orange juice", cat: "Getränke", catEn: "Drinks", level: 3 },

  // Nüsse & Hülsenfrüchte
  { de: "Mandeln", en: "Almonds", cat: "Nüsse", catEn: "Nuts", level: 1 },
  { de: "Haselnüsse", en: "Hazelnuts", cat: "Nüsse", catEn: "Nuts", level: 2 },
  { de: "Walnüsse", en: "Walnuts", cat: "Nüsse", catEn: "Nuts", level: 3 },
  { de: "Cashews", en: "Cashews", cat: "Nüsse", catEn: "Nuts", level: 3 },
  { de: "Erdnüsse", en: "Peanuts", cat: "Nüsse", catEn: "Nuts", level: 3 },
  { de: "Kichererbsen", en: "Chickpeas", cat: "Hülsenfrüchte", catEn: "Legumes", level: 2 },
  { de: "Linsen", en: "Lentils", cat: "Hülsenfrüchte", catEn: "Legumes", level: 2 },
  { de: "Sojabohnen", en: "Soybeans", cat: "Hülsenfrüchte", catEn: "Legumes", level: 3 },

  // Sonstiges
  { de: "Ei", en: "Egg", cat: "Sonstiges", catEn: "Other", level: 1 },
  { de: "Honig", en: "Honey", cat: "Sonstiges", catEn: "Other", level: 0 },
  { de: "Olivenöl", en: "Olive oil", cat: "Sonstiges", catEn: "Other", level: 0 },
  { de: "Essig (Balsamico)", en: "Balsamic vinegar", cat: "Sonstiges", catEn: "Other", level: 3 },
  { de: "Sojasauce", en: "Soy sauce", cat: "Sonstiges", catEn: "Other", level: 3 },
  { de: "Senf", en: "Mustard", cat: "Sonstiges", catEn: "Other", level: 2 },
  { de: "Schokolade (dunkel)", en: "Dark chocolate", cat: "Sonstiges", catEn: "Other", level: 3 },
  { de: "Hefe (Backhefe)", en: "Baker's yeast", cat: "Sonstiges", catEn: "Other", level: 3 },
  { de: "Tofu", en: "Tofu", cat: "Sonstiges", catEn: "Other", level: 2 }
];
