import React, { useState } from "react";
import FileUpload from "./components/FileUpload";
import RecipeList from "./components/RecipeList";
import RecipeDetails from "./components/RecipeDetails";
import { uploadRecipes } from "./services/api";

export default function App() {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleParsed = (uploadedFile) => {
    setFile(uploadedFile);
    setResults([]);
    setSelectedRecipe(null);
    setError(null);
  };

  
  const handleProcess = async () => {
    if (!file) return;

    try {
      setLoading(true);
      const response = await uploadRecipes(file);

      // 🔥 IMPORTANT FIX
      const recipes = response.recipes || response;

      setResults(recipes);
      setSelectedRecipe(recipes[0]);
    } catch {
      setError("Failed to process file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
      <h1>Allergen Label Displayer</h1>

      <FileUpload onParsed={handleParsed} />

      {file && (
        <button onClick={handleProcess} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Recipes"}
        </button>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {results.length > 0 && (
        <div style={{ display: "flex", gap: 24, marginTop: 24 }}>
          <RecipeList
            recipes={results}
            selected={selectedRecipe}
            onSelect={setSelectedRecipe}
          />

          <RecipeDetails recipe={selectedRecipe} />
        </div>
      )}
    </div>
  );
}
