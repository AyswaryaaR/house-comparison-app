import { useState } from "react";
import { gitUsersAPI } from "../api/gitUsersAPI";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
//userData=[{img:"",name:"",bio:"",followers:"",following:""}]
const GitHubSearch = () => {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const fetchUser = async (username) => {
    const { data, error } = await gitUsersAPI(username);
    setUserData(data);
    console.log(data);
    setError(error);
    setLoading(false);
  };
  return (
    <>
      <h2>Enter the costumer's Name </h2>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <SearchBar
          username={username}
          setUsername={setUsername}
          onSearch={() => fetchUser(username)}
        />
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {userData && <UserCard user={userData} />}
      </div>
    </>
  );
};
export default GitHubSearch;
