export async function summarizeBook(
  text
) {
  return `
Summary:

This is a placeholder summary.

AI integration will be added later.
`;
}

export async function createQuiz(
  text
) {
  return [
    {
      question:
        "Placeholder question?",
      answer:
        "Placeholder answer",
    },
  ];
}

export async function createFlashcards(
  text
) {
  return [
    {
      front:
        "Front",
      back:
        "Back",
    },
  ];
}
