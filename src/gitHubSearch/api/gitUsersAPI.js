//const usersURL = "https://api.github.com/users";
export const gitUsersAPI = async (user) => {
  //if (!user || user.length < 3) return;
  const res = await fetch(`https://api.github.com/users/${user}`);
  if (!res.ok) {
    return { data: null, error: "User not found" };
  }
  const data = await res.json();
  return { data, error: null };
};
