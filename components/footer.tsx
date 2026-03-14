export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-right">
            <p className="text-sm font-medium">توكويز - منصة تعليمية للتوجيهي</p>
            <p className="text-xs opacity-70 mt-1">جميع الحقوق محفوظة 2026</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="opacity-70">للتواصل والدعم</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
