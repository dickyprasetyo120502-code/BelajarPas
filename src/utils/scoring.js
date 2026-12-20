const TIE_BREAK_ORDER = ['visual', 'auditori', 'kinestetik'];

export function calculateLearningStyleResult(answers) {
  const scores = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  Object.values(answers).forEach((style) => {
    if (Object.prototype.hasOwnProperty.call(scores, style)) {
      scores[style] += 1;
    }
  });

  let primaryStyle = TIE_BREAK_ORDER[0];
  let highestScore = -1;

  TIE_BREAK_ORDER.forEach((style) => {
    if (scores[style] > highestScore) {
      highestScore = scores[style];
      primaryStyle = style;
    }
  });

  const total = Object.values(scores).reduce((sum, count) => sum + count, 0);

  return {
    primaryStyle,
    scores,
    total,
  };
}
