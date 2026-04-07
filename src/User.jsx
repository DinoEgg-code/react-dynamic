export default function User({ user }) {
  const isLeanneGraham = user?.name === "Leanne Graham";

  return <li style={isLeanneGraham ? { color: "red" } : undefined}>{user?.name}</li>;
}

