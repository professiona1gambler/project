export const increment = () => ({
  type: "INCREMENT"
});

export const decrement = () => ({
  type: "DECREMENT"
});

export const addNumber = (number) => ({
  type: "ADD_NUMBER",
  payload: number
});