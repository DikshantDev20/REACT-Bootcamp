
export default function ComplexDashboardLayout({
  children,
  revenue,
  users,
  notification,
  login,
}: {
  children: React.ReactNode;
  revenue: React.ReactNode;
  users: React.ReactNode;
  notification: React.ReactNode;
  login: React.ReactNode;
}) {
  const isLoggedIn = true;

  return isLoggedIn ? (
    <>
      <h1>Complex Dashboard Layout</h1>
      {children}
      {revenue}
      {users}
      {notification}
    </>
  ):(
    <>
    {login}
    </>
  );
}
