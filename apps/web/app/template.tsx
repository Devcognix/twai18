/* Route transition: each page fades in as it mounts. Opacity only, so fixed and sticky children are unaffected. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
