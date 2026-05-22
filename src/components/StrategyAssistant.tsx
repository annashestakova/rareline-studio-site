"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  assistantQuestions,
  assistantStorageKey,
  packages,
  type PackageKey,
} from "@/data/site";

type AnswerMap = Record<string, number>;

type StrategyAssistantProps = {
  compact?: boolean;
};

const packageOrder: PackageKey[] = ["start", "growth", "flagship", "vibe"];

function createEmptyAnswers(): AnswerMap {
  return Object.fromEntries(assistantQuestions.map((question) => [question.id, -1]));
}

function buildScores(answers: AnswerMap) {
  return assistantQuestions.reduce<Record<PackageKey, number>>(
    (acc, question) => {
      const selectedIndex = answers[question.id];
      if (selectedIndex < 0) return acc;
      const selected = question.options[selectedIndex];
      for (const key of packageOrder) {
        acc[key] += selected.weights[key];
      }
      return acc;
    },
    { start: 0, growth: 0, flagship: 0, vibe: 0 },
  );
}

function buildSummaryText(
  recommendation: (typeof packages)[number],
  answers: AnswerMap,
  signals: string[],
) {
  const lines = assistantQuestions.map((question) => {
    const selectedIndex = answers[question.id];
    const selected = selectedIndex >= 0 ? question.options[selectedIndex] : null;
    return `${question.title}: ${selected?.label ?? "не выбрано"}`;
  });

  return [
    `Рекомендованный пакет: ${recommendation.name} (${recommendation.price})`,
    `Сигналы проекта: ${signals.join(", ")}`,
    ...lines,
  ].join("\n");
}

export function StrategyAssistant({ compact = false }: StrategyAssistantProps) {
  const [answers, setAnswers] = useState<AnswerMap>(() => {
    if (typeof window === "undefined") {
      return createEmptyAnswers();
    }

    const raw = window.localStorage.getItem(assistantStorageKey);
    if (!raw) {
      return createEmptyAnswers();
    }

    try {
      const parsed = JSON.parse(raw) as AnswerMap;
      return { ...createEmptyAnswers(), ...parsed };
    } catch {
      window.localStorage.removeItem(assistantStorageKey);
      return createEmptyAnswers();
    }
  });
  const [copyState, setCopyState] = useState<"idle" | "done">("idle");

  useEffect(() => {
    window.localStorage.setItem(assistantStorageKey, JSON.stringify(answers));
  }, [answers]);

  const currentIndex = assistantQuestions.findIndex((question) => answers[question.id] < 0);
  const completed = currentIndex === -1;

  const scores = useMemo(() => buildScores(answers), [answers]);
  const recommendation = useMemo(() => {
    const bestKey = packageOrder.reduce((best, key) => {
      if (scores[key] > scores[best]) return key;
      return best;
    }, packageOrder[0]);

    return packages.find((item) => item.key === bestKey) ?? packages[1];
  }, [scores]);

  const selectedSignals = useMemo(() => {
    return assistantQuestions
      .map((question) => {
        const selectedIndex = answers[question.id];
        return selectedIndex >= 0 ? question.options[selectedIndex].label : null;
      })
      .filter(Boolean) as string[];
  }, [answers]);

  const summaryText = useMemo(
    () => buildSummaryText(recommendation, answers, selectedSignals),
    [answers, recommendation, selectedSignals],
  );

  async function handleCopy() {
    await navigator.clipboard.writeText(summaryText);
    setCopyState("done");
    window.setTimeout(() => setCopyState("idle"), 2000);
  }

  function resetAssistant() {
    const empty = createEmptyAnswers();
    setAnswers(empty);
    window.localStorage.setItem(assistantStorageKey, JSON.stringify(empty));
  }

  function chooseAnswer(questionId: string, optionIndex: number) {
    setAnswers((current) => ({ ...current, [questionId]: optionIndex }));
  }

  const activeQuestion = !completed ? assistantQuestions[currentIndex] : null;

  return (
    <div className={`assistant-card${compact ? " assistant-card-compact" : ""}`}>
      <div className="assistant-topline">
        <p className="eyebrow">Strategy Assistant</p>
        <span>{completed ? "результат готов" : `${currentIndex + 1}/${assistantQuestions.length}`}</span>
      </div>

      {!completed && activeQuestion ? (
        <div className="assistant-body">
          <h3>{activeQuestion.title}</h3>
          <div className="assistant-options">
            {activeQuestion.options.map((option, optionIndex) => (
              <button
                className="assistant-option"
                key={option.label}
                type="button"
                onClick={() => chooseAnswer(activeQuestion.id, optionIndex)}
              >
                <strong>{option.label}</strong>
                <span>{option.description}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {completed ? (
        <div className="assistant-summary">
          <div>
            <p className="eyebrow">Рекомендация</p>
            <h3>{recommendation.name}</h3>
            <p className="price-signal">{recommendation.price}</p>
            <p>{recommendation.summary}</p>
          </div>
          <div className="assistant-tags">
            {selectedSignals.map((signal) => (
              <span key={signal}>{signal}</span>
            ))}
          </div>
          <div className="assistant-actions">
            <button className="button button-primary" type="button" onClick={handleCopy}>
              {copyState === "done" ? "Результат скопирован" : "Скопировать результат"}
            </button>
            <Link className="button button-ghost" href="/contact">
              Перейти к контакту
            </Link>
            <button className="button button-soft" type="button" onClick={resetAssistant}>
              Пройти заново
            </button>
          </div>
        </div>
      ) : null}

      {!completed ? (
        <div className="assistant-footnote">
          <p>
            Ассистент помогает отсечь шум и сразу понять, какой формат сайта
            и бюджетный диапазон подходят проекту.
          </p>
        </div>
      ) : null}
    </div>
  );
}
