const { add } = require("./cpp");

test("empty string returns 0", () => {
    expect(add("")).toBe(0);
});

test("single number returns that number", () => {
    expect(add("5")).toBe(5);
});

test("two comma-separated numbers returns their sum", () => {
    expect(add("1,2")).toBe(3);
});

test("three comma-separated numbers returns their sum", () => {
    expect(add("1,2,3")).toBe(6);
});