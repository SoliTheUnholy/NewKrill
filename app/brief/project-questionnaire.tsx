"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import {
  Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices,
  QuestionnaireError, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious,
  QuestionnaireProgress, QuestionnaireSubmit, QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { questions } from "./questions"

export function ProjectQuestionnaire() {
  const [summary, setSummary] = useState<FormData | null>(null)

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSummary(new FormData(event.currentTarget))
  }

  if (summary) {
    return (
      <section aria-label="Project brief preview" className="space-y-5">
        <h2 tabIndex={-1} ref={(node) => node?.focus()} className="text-2xl font-semibold">Your brief preview</h2>
        <dl className="divide-y">
          {questions.map(({ name, title }) => (
            <div key={name} className="py-3">
              <dt className="text-sm text-muted-foreground">{title}</dt>
              <dd className="mt-1 font-medium">{String(summary.get(name) ?? "")}</dd>
            </div>
          ))}
        </dl>
        <Button type="button" onClick={() => setSummary(null)}>Start again</Button>
      </section>
    )
  }

  return (
    <Questionnaire items={questions} onSubmit={preview} aria-label="Project brief">
      <QuestionnaireProgress className="text-xs" />
      {questions.map(({ name, title, choices, required }) => (
        <QuestionnaireItem key={name} name={name} required={required}>
          <QuestionnaireTitle className="text-2xl">{title}</QuestionnaireTitle>
          <QuestionnaireChoices>
            {choices.map(({ value }) => (
              <QuestionnaireChoice key={value} value={value} className="items-center border border-border px-4 py-3 text-base">{value}</QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError>Choose an option to continue.</QuestionnaireError>
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Preview brief</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
