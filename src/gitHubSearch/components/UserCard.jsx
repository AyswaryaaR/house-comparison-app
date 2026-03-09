const UserCard = ({ user }) => {
  return (
    <div
      style={{
        border: "1px solid #eee",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <img
        src={user.avatar_url}
        alt={user.login}
        style={{ width: "100px", borderRadius: "50%" }}
      />
      <h2>{user.name || user.login}</h2>
      <p>{user.bio}</p>

      <div style={{ marginTop: "10px" }}>
        <strong>Followers:</strong> {user.followers} |
        <strong> Following:</strong> {user.following}
      </div>

      <a
        href={user.html_url}
        target="_blank"
        style={{ display: "block", marginTop: "10px" }}
      >
        View Profile
      </a>
    </div>
  );
};
export default UserCard;
