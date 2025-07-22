import XView from "../../XView";

function Profile({ profile, loadProfile, logout }) {
  return (
    profile ? (
      <XView profile={profile} reload={loadProfile} logout={logout} />
    ) : (
      <p>Loading profile...</p>
    )
  );
}

export default Profile;
