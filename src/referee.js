function referee(input) {
  const { priority } = input;

  const stacks = {
    MERN: {
      pros: [
        "Fast development speed",
        "Single language (JavaScript)",
        "Great for MVPs and startups"
      ],
      cons: [
        "Backend structure can become messy",
        "Scaling requires strong discipline"
      ]
    },
    "Django + React": {
      pros: [
        "Strong backend structure",
        "Built-in security features",
        "Better for long-term scalability"
      ],
      cons: [
        "Slower initial development",
        "Higher learning curve"
      ]
    }
  };

  let recommendation;

  if (priority === "speed") {
    recommendation =
      "Choose MERN if rapid development and quick iteration are your top priorities.";
  } else if (priority === "scalability") {
    recommendation =
      "Choose Django + React if long-term scalability and structure matter more.";
  } else {
    recommendation =
      "Both stacks are valid; the best choice depends on whether speed or structure matters more to you.";
  }

  return {
    comparison: stacks,
    tradeOff: "Speed vs Structure",
    recommendation
  };
}

module.exports = referee;
