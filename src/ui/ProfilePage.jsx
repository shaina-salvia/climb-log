// Shows who is logged in and a little summary.
export default function ProfilePage({ user, climbCount }) {
    const name = user.displayName || "Climber";
    const memberSince = new Date(user.metadata.creationTime).toLocaleDateString();

    return (
        <section>
            <h2>Your profile</h2>
            <div className="profile">
                {user.photoURL && <img className="avatar" src={user.photoURL} alt="" />}
                <div className="info">
                    <span className="result">{name}</span>
                    <span className="meta">{user.email}</span>
                    <span className="meta">Logging climbs since {memberSince}</span>
                    <span className="meta">{climbCount} climbs logged</span>
                </div>
            </div>
        </section>
    );
}