export default (count, isLLC) => {
  const price = isLLC
    ? (count < 1000 ? 0.17 : count < 5000 ? 0.16 : count < 10000 ? 0.15 : 0.14)
    : (count < 1000 ? 0.14 : count < 5000 ? 0.13 : count < 10000 ? 0.12 : 0.11)
  const cost = price*count

  return cost > 10 ? cost : 10
}
