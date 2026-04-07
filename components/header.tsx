import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-gray-100 border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Product Unit Cost Overview</h1>

        <Button variant="outline" className="rounded-full bg-white hover:bg-gray-50">
          View 1 (Main)
        </Button>
      </div>
    </header>
  )
}
