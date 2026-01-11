const referee = require("./referee");

const result = referee({ priority: "speed" });
console.log(JSON.stringify(result, null, 2));