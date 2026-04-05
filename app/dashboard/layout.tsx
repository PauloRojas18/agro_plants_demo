// Dashboard pages have their own layout - no navbar/footer
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <div style={{ margin: 0, padding: 0 }}>{children}</div>
}
