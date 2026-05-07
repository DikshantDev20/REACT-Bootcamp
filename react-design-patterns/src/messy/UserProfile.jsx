import { useEffect, useState } from "react";

const fallbackUser = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com",
  bio: "Full-stack developer passionate about React and Node.js. Love building scalable web applications and mentoring junior developers.",
  avatar:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=80",
};

const fallbackPosts = [
  {
    id: 1,
    title: "Understanding React Hooks: A Deep Dive",
    excerpt:
      "React Hooks have revolutionized the way we write React components. In this comprehensive guide, we'll explore the most commonly used hooks and learn how they simplify state and side effects...",
  },
  {
    id: 2,
    title: "Container/Presenter Pattern in Real Projects",
    excerpt:
      "Separating business logic from UI components improves maintainability and readability. Here is a practical way to introduce the pattern into existing codebases...",
  },
  {
    id: 3,
    title: "Scaling Frontend Apps with Feature Modules",
    excerpt:
      "Feature-based folder structures keep teams productive as apps grow. Let's look at trade-offs, naming conventions, and migration tips...",
  },
];

const UserProfile = ({ userId = 1 }) => {
  const [user, setUser] = useState(fallbackUser);
  const [posts, setPosts] = useState(fallbackPosts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: fallbackUser.name,
    email: fallbackUser.email,
    bio: fallbackUser.bio,
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const baseUrl = import.meta.env.VITE_API_URL;
        if (!baseUrl) {
          return;
        }

        const [userRes, postRes] = await Promise.all([
          fetch(`${baseUrl}/api/users/${userId}`),
          fetch(`${baseUrl}/api/users/${userId}/posts`),
        ]);

        if (userRes.ok) {
          const userJson = await userRes.json();
          const userData = userJson?.data ?? userJson;
          setUser((prev) => ({ ...prev, ...userData }));
          setFormData({
            name: userData?.name ?? fallbackUser.name,
            email: userData?.email ?? fallbackUser.email,
            bio: userData?.bio ?? fallbackUser.bio,
          });
        }

        if (postRes.ok) {
          const postJson = await postRes.json();
          const postData = postJson?.data ?? postJson;
          if (Array.isArray(postData) && postData.length > 0) {
            setPosts(postData);
          }
        }
      } catch (fetchError) {
        setError(fetchError.message || "Failed to fetch profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId]);

  const handleEditClick = () => {
    setFormData({
      name: user?.name ?? "",
      email: user?.email ?? "",
      bio: user?.bio ?? "",
    });
    setIsEditing(true);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    try {
      const baseUrl = import.meta.env.VITE_API_URL;
      if (baseUrl) {
        const response = await fetch(`${baseUrl}/api/users/${userId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error("Could not save profile");
        }

        const json = await response.json();
        const updatedUser = json?.data ?? json;
        setUser((prev) => ({ ...prev, ...updatedUser }));
      } else {
        setUser((prev) => ({ ...prev, ...formData }));
      }

      setIsEditing(false);
      setError("");
    } catch (saveError) {
      setError(saveError.message || "Failed to save profile");
    }
  };

  if (loading) {
    return <div style={{ color: "#fff" }}>Loading profile...</div>;
  }

  return (
    <section style={styles.page}>
      <div style={styles.card}>
        {error ? <p style={styles.errorText}>{error}</p> : null}

        <div style={styles.profileRow}>
          <img src={user.avatar} alt={user.name} style={styles.avatar} />

          <div style={styles.profileInfo}>
            {isEditing ? (
              <div style={styles.form}>
                <input
                  style={styles.input}
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Name"
                />
                <input
                  style={styles.input}
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                />
                <textarea
                  style={styles.textarea}
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  placeholder="Bio"
                />
                <div style={styles.buttonGroup}>
                  <button style={styles.primaryButton} onClick={handleSaveProfile}>
                    Save Profile
                  </button>
                  <button
                    style={styles.secondaryButton}
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h1 style={styles.name}>{user.name}</h1>
                <p style={styles.email}>{user.email}</p>
                <p style={styles.bio}>{user.bio}</p>
                <button style={styles.primaryButton} onClick={handleEditClick}>
                  Edit Profile
                </button>
              </>
            )}
          </div>
        </div>

        <hr style={styles.divider} />

        <h2 style={styles.sectionTitle}>📝 Recent Posts ({posts.length})</h2>
        <div style={styles.postsList}>
          {posts.map((post) => (
            <article key={post.id} style={styles.postCard}>
              <h3 style={styles.postTitle}>{post.title}</h3>
              <p style={styles.postExcerpt}>
                {post.excerpt || post.body || "No post content available."}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "#111a2a",
    color: "#f5f7ff",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 20px",
    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "920px",
    background: "linear-gradient(180deg, #1a2438 0%, #131d2f 100%)",
    borderRadius: "18px",
    border: "1px solid #25314a",
    padding: "36px",
    boxShadow: "0 20px 55px rgba(0, 0, 0, 0.35)",
  },
  profileRow: {
    display: "flex",
    gap: "24px",
    alignItems: "flex-start",
  },
  avatar: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid #e7ecff",
    boxShadow: "0 8px 18px rgba(0,0,0,0.25)",
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    margin: 0,
    fontSize: "48px",
    lineHeight: 1.1,
    letterSpacing: "-0.02em",
  },
  email: {
    margin: "10px 0 0 0",
    color: "#9fb1d7",
    fontSize: "24px",
  },
  bio: {
    margin: "20px 0 0 0",
    color: "#d8e1f8",
    maxWidth: "780px",
    fontSize: "31px",
    lineHeight: 1.6,
  },
  primaryButton: {
    marginTop: "20px",
    border: "none",
    borderRadius: "14px",
    padding: "14px 26px",
    fontWeight: 700,
    color: "#eaf1ff",
    fontSize: "18px",
    cursor: "pointer",
    background: "linear-gradient(135deg, #2f80ed 0%, #2d6cdf 100%)",
    boxShadow: "0 8px 20px rgba(47, 128, 237, 0.35)",
  },
  secondaryButton: {
    marginTop: "20px",
    border: "1px solid #41557f",
    borderRadius: "14px",
    padding: "14px 22px",
    fontWeight: 700,
    color: "#d4def5",
    fontSize: "18px",
    cursor: "pointer",
    background: "transparent",
  },
  buttonGroup: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  divider: {
    border: 0,
    borderTop: "2px solid #33486e",
    margin: "36px 0",
  },
  sectionTitle: {
    margin: 0,
    fontSize: "44px",
    color: "#f2f5ff",
    letterSpacing: "-0.02em",
  },
  postsList: {
    marginTop: "24px",
    display: "grid",
    gap: "20px",
  },
  postCard: {
    background: "#18243a",
    border: "1px solid #2b3d60",
    borderRadius: "16px",
    padding: "24px 28px",
  },
  postTitle: {
    margin: 0,
    fontSize: "43px",
    color: "#e8efff",
  },
  postExcerpt: {
    margin: "16px 0 0 0",
    fontSize: "36px",
    color: "#b9c8e9",
    fontStyle: "italic",
    lineHeight: 1.5,
  },
  form: {
    display: "grid",
    gap: "12px",
    marginTop: "6px",
  },
  input: {
    borderRadius: "10px",
    border: "1px solid #3a4f75",
    background: "#0f1727",
    color: "#e7efff",
    padding: "12px 14px",
    fontSize: "16px",
  },
  textarea: {
    borderRadius: "10px",
    border: "1px solid #3a4f75",
    background: "#0f1727",
    color: "#e7efff",
    padding: "12px 14px",
    fontSize: "16px",
    minHeight: "92px",
    resize: "vertical",
  },
  errorText: {
    marginTop: 0,
    marginBottom: "14px",
    color: "#ff8f8f",
    fontWeight: 600,
  },
};

export default UserProfile;