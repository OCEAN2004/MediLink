import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import ReactMarkdown from "react-markdown";
import { Link, useNavigate } from "react-router-dom";
import { Loader2, Upload, Pizza } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Chatbot } from "../components/Chatbot";
import { analyzeNutrition } from "../lib/Gemini";

function NutritionAnalyzer() {
  const [file, setFile] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [foodName, setFoodName] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const onDrop = (acceptedFiles) => {
    setFile(acceptedFiles[0]);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!foodName.trim()) {
      setError("Please enter the name of the food item.");
      return;
    }

    if (!quantity.trim()) {
      setError("Please enter the quantity of the food item.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis("");

    try {
      const nutritionData = await analyzeNutrition(
  foodName,
  quantity
);

setAnalysis(nutritionData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Error during analysis:", err);
    } finally {
      setLoading(false);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
    },
    maxSize: 5 * 1024 * 1024,
  });

  const switchToUserHome = () => {
    navigate("/userhome");
  };

  return (
    <div className="min-h-screen relative bg-black">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808020_1px,transparent_1px),linear-gradient(to_bottom,#80808020_1px,transparent_1px)] bg-size-[14px_24px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_100%_200px,#000000,transparent)]" />

      <div className="relative z-10">
        <div className="container mx-auto">
          <nav className="p-4 sm:p-6">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={switchToUserHome}
              className="cursor-pointer flex items-center text-2xl sm:text-3xl font-bold bg-linear-to-r from-blue-500 to-green-400 bg-clip-text text-transparent gap-2 sm:gap-3"
            >
              <img
                src="/icons.webp"
                alt="Logo"
                className="w-10 h-10 sm:w-14 sm:h-14"
              />
              <span>MediLink</span>
            </motion.button>
          </nav>

          <div className="max-w-2xl mx-auto">
            <header className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <Pizza className="w-8 h-8 text-green-400" />
                <h1 className="text-4xl font-bold text-white">
                  Nutrition Analyzer
                </h1>
              </motion.div>
            </header>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="foodName"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Food Item Name (Required)
                </label>

                <input
                  type="text"
                  id="foodName"
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                  placeholder="e.g., Dal Chawal, Pizza, Burger"
                  className="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-xl text-white placeholder-gray-500 focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all duration-300"
                />
              </div>

              <div>
                <label
                  htmlFor="quantity"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Quantity (Required)
                </label>

                <input
                  type="text"
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 100g, 1 cup, 2 pieces"
                  className="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-xl text-white placeholder-gray-500 focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all duration-300"
                />
              </div>

              <div
                {...getRootProps()}
                className="border-2 border-dashed border-neutral-800 rounded-xl p-12 text-center cursor-pointer transition-all duration-300 hover:border-neutral-700 hover:bg-white/5 bg-black/20 backdrop-blur-sm shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 active:translate-y-2"
              >
                <input {...getInputProps()} />
                <Upload className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                <p className="text-neutral-400">
                  {file
                    ? `Uploaded: ${file.name}`
                    : "Drag & drop a food image (Optional)"}
                </p>
              </div>

              <Chatbot />

              <div className="flex justify-center mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAnalyze}
                  disabled={loading || !foodName.trim() || !quantity.trim()}
                  className="px-12 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 disabled:opacity-50 disabled:hover:bg-neutral-900 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-all duration-300 flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <span>Analyze Nutrition</span>
                  )}
                </motion.button>
              </div>

              <AnimatePresence>
                {analysis && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mt-8 p-6 bg-neutral-900/50 rounded-xl border border-neutral-800 backdrop-blur-sm"
                  >
                    <h3 className="text-xl font-medium mb-4 text-white text-center">
                      Nutrition Analysis for {foodName}
                    </h3>

                    <div className="prose prose-invert max-w-none text-white">
                      <ReactMarkdown>{analysis}</ReactMarkdown>
                    </div>
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-200 text-center"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NutritionAnalyzer;