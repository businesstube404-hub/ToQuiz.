export function AdSidebar() {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-24 space-y-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground text-center mb-2">إعلان</p>
          <div className="bg-secondary rounded-lg h-64 flex items-center justify-center">
            <span className="text-muted-foreground text-sm">مساحة إعلانية</span>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground text-center mb-2">إعلان</p>
          <div className="bg-secondary rounded-lg h-40 flex items-center justify-center">
            <span className="text-muted-foreground text-sm">مساحة إعلانية</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
