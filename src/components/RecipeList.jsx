import React from "react";

export default function RecipeList({ recipes, selected, onSelect }) {
  return (
    <div style={{ width: 250 }}>
      <h3>Recipes</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {recipes.map((r) => (
          <li
            key={r.recipe_name}
            onClick={() => onSelect(r)}
            style={{
              padding: 10,
              cursor: "pointer",
              background:
                selected?.recipe_name === r.recipe_name ? "#eef" : "transparent"
            }}
          >
            {r.recipe_name}
          </li>
        ))}
      </ul>
    </div>
  );
}
