import React, { useState } from "react";
import { Trash2, X, Home } from "lucide-react";
import { Question, QuestionType } from "../types";
import { quizService } from "../services/quizService";

interface Props {
  onNavigate: (page: "list" | "create" | "detail", id?: number) => void;
}

const QuizCreation: React.FC<Props> = ({ onNavigate }) => {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const addQuestion = (type: QuestionType) => {
    const newQuestion: Question = {
      type,
      text: "",
      answer: type === "checkbox" ? [] : "",
      ...(type !== "input" ? { options: [""] } : {}),
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const addOption = (qIndex: number) => {
    const updated = [...questions];
    const question = updated[qIndex];
    if (question.options) {
      question.options.push("");
    }
    setQuestions(updated);
  };

  const updateOption = (qIndex: number, oIndex: number, value: string) => {
    const updated = [...questions];
    const question = updated[qIndex];
    if (question.options) {
      question.options[oIndex] = value;
    }
    setQuestions(updated);
  };

  const removeOption = (qIndex: number, oIndex: number) => {
    const updated = [...questions];
    const question = updated[qIndex];
    if (question.options) {
      question.options.splice(oIndex, 1);
    }
    setQuestions(updated);
  };

  const handleCheckboxChange = (qIndex: number, option: string | number) => {
    const updated = [...questions];
    const current = updated[qIndex].answer as (string | number)[];
    updated[qIndex].answer = current.includes(option)
      ? current.filter((a) => a !== option)
      : [...current, option];
    setQuestions(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) return setError("Quiz title is required");
    if (questions.length === 0)
      return setError("At least one question is required");

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.text.trim())
        return setError(`Question ${i + 1}: Text is required`);
      if (q.type !== "input" && (!q.options || q.options.length === 0))
        return setError(`Question ${i + 1}: At least one option is required`);
      if (q.type === "checkbox" && (q.answer as any[]).length === 0)
        return setError(
          `Question ${i + 1}: At least one answer must be selected`
        );
      if (q.type !== "checkbox" && !q.answer)
        return setError(`Question ${i + 1}: Answer is required`);
    }

    setLoading(true);
    try {
      await quizService.createQuiz({ title, questions });
      setTitle("");
      setQuestions([]);
      onNavigate("list");
    } catch {
      setError("Failed to create quiz. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Create Quiz</h1>
        <button
          onClick={() => onNavigate("list")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
        >
          <Home size={20} /> Back to List
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Quiz Title"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {questions.map((q, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-md space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">
                Question {i + 1} ({q.type})
              </h3>
              <button
                type="button"
                onClick={() => removeQuestion(i)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={20} />
              </button>
            </div>
            <input
              type="text"
              placeholder="Question text"
              value={q.text}
              onChange={(e) => updateQuestion(i, "text", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            {q.type !== "input" && (
              <div className="space-y-2">
                {q.options?.map((opt, oIndex) => (
                  <div key={oIndex} className="flex gap-2">
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => updateOption(i, oIndex, e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder={`Option ${oIndex + 1}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeOption(i, oIndex)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addOption(i)}
                  className="text-blue-600 text-sm"
                >
                  + Add Option
                </button>
              </div>
            )}

            {q.type === "input" && (
              <input
                type="text"
                placeholder="Answer"
                value={q.answer as string}
                onChange={(e) => updateQuestion(i, "answer", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            )}

            {q.type === "radio" &&
              q.options?.map((opt, oIndex) => (
                <label key={oIndex} className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={q.answer === opt}
                    onChange={() => updateQuestion(i, "answer", opt)}
                    className="w-4 h-4 text-blue-600"
                  />
                  {opt}
                </label>
              ))}

            {q.type === "checkbox" &&
              q.options?.map((opt, oIndex) => (
                <label key={oIndex} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={(q.answer as any[]).includes(opt)}
                    onChange={() => handleCheckboxChange(i, opt)}
                    className="w-4 h-4 text-blue-600"
                  />
                  {opt}
                </label>
              ))}

            {q.type === "select" && (
              <select
                value={q.answer as string}
                onChange={(e) => updateQuestion(i, "answer", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select answer</option>
                {q.options?.map((opt, oIndex) => (
                  <option key={oIndex} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}
          </div>
        ))}

        <div className="flex gap-2 flex-wrap">
          {(["input", "radio", "checkbox", "select"] as QuestionType[]).map(
            (type) => {
              const colorMap: Record<QuestionType, string> = {
                input: "bg-blue-500 hover:bg-blue-600 text-white",
                radio: "bg-purple-500 hover:bg-purple-600 text-white",
                checkbox: "bg-green-500 hover:bg-green-600 text-white",
                select: "bg-orange-500 hover:bg-orange-600 text-white",
              };
              
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => addQuestion(type)}
                  className={`px-4 py-2 rounded font-medium capitalize ${colorMap[type]}`}
                >
                  Add {type} question
                </button>
              );
            }
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {loading ? "Creating..." : "Create Quiz"}
        </button>
      </form>
    </div>
  );
};

export default QuizCreation;
