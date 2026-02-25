"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User } from "lucide-react"
import type { Employee } from "@/lib/labor-mix-data"
import { useState, useRef, useEffect } from "react"

type EmployeeScorecardProps = {
  employee: Employee
  action?: string | null
  onActionSelect?: (employeeId: string, action: string) => void
}

export function EmployeeScorecard({ employee, action, onActionSelect }: EmployeeScorecardProps) {
  const [showContextMenu, setShowContextMenu] = useState(false)
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 })
  const menuRef = useRef<HTMLDivElement>(null)

  const getTenureColor = (category: string) => {
    if (category.includes("New")) return "bg-yellow-100 text-yellow-800 border-yellow-300"
    if (category.includes("Intermediate")) return "bg-blue-100 text-blue-800 border-blue-300"
    return "bg-green-100 text-green-800 border-green-300"
  }

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    setMenuPosition({ x: e.clientX, y: e.clientY })
    setShowContextMenu(true)
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowContextMenu(false)
      }
    }

    if (showContextMenu) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showContextMenu])

  const handleActionClick = (selectedAction: string) => {
    if (onActionSelect) {
      onActionSelect(employee.id, selectedAction)
    }
    setShowContextMenu(false)
  }

  return (
    <>
      <Card
        className={`p-1 hover:shadow-md transition-shadow border leading-none ${
          action ? "bg-red-50 border-red-300" : ""
        }`}
        onContextMenu={handleContextMenu}
      >
        {action && (
          <div className="bg-red-100 border border-red-300 rounded px-1.5 mb-1">
            <p className="text-xs font-bold text-red-800 leading-tight text-center">{action}</p>
          </div>
        )}

        <div className="flex items-start gap-1 mb-1">
          <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
            <User className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-sm leading-tight truncate">{employee.name}</h3>
            <p className="text-xs text-gray-500 leading-tight">{employee.id}</p>
          </div>
        </div>

        <div className="space-y-0.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500 leading-tight">Title:</span>
            <Badge variant="outline" className="text-xs py-0.5 px-1.5 h-auto leading-tight">
              {employee.title}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500 leading-tight">Shift:</span>
            <span className="text-xs font-semibold text-gray-900 leading-tight">{employee.shift}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1 bg-gray-50 rounded p-1 my-1">
          <div>
            <p className="text-xs text-gray-500 leading-tight">Skill</p>
            <p className="text-sm font-bold text-blue-600 leading-tight">{employee.skillLevel}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 leading-tight">Rate</p>
            <p className="text-sm font-bold text-green-600 leading-tight">${employee.laborRate}</p>
          </div>
        </div>

        <div className="mb-1">
          <Badge
            className={`w-full justify-center py-0.5 text-xs h-auto leading-tight ${getTenureColor(employee.tenureCategory)}`}
          >
            {employee.tenureCategory}
          </Badge>
        </div>

        <div className="space-y-0.5 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-500 leading-tight">Seniority:</span>
            <span className="font-semibold text-gray-900 leading-tight">{employee.seniority}y</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 leading-tight">Hired:</span>
            <span className="font-semibold text-gray-900 leading-tight">{employee.hireDate}</span>
          </div>
        </div>

        <div className="mt-1">
          <p className="text-xs font-medium text-gray-500 leading-tight">Primary:</p>
          <p className="text-xs text-gray-900 font-medium leading-tight">{employee.experienceStation}</p>
        </div>

        <div className="border-t border-gray-200 mt-1 pt-1">
          <p className="text-xs font-medium text-gray-500 leading-tight">Alt:</p>
          <div className="space-y-0.5">
            <p className="text-xs text-gray-700 leading-tight">• {employee.alternateStation1}</p>
            <p className="text-xs text-gray-700 leading-tight">• {employee.alternateStation2}</p>
          </div>
        </div>
      </Card>

      {showContextMenu && (
        <div
          ref={menuRef}
          className="fixed bg-white border border-gray-300 rounded-lg shadow-lg py-1 z-50"
          style={{ left: `${menuPosition.x}px`, top: `${menuPosition.y}px` }}
        >
          {action ? (
            <button
              className="w-full px-4 py-2 text-left text-sm hover:bg-green-100 text-green-700 font-medium"
              onClick={() => handleActionClick("reinstate")}
            >
              Reinstate Employee
            </button>
          ) : (
            <>
              <button
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 text-gray-700"
                onClick={() => handleActionClick("Removed from station")}
              >
                Remove from station
              </button>
              <button
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 text-gray-700"
                onClick={() => handleActionClick(`Moved to ${employee.alternateStation1}`)}
              >
                Move to {employee.alternateStation1}
              </button>
              <button
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 text-gray-700"
                onClick={() => handleActionClick(`Moved to ${employee.alternateStation2}`)}
              >
                Move to {employee.alternateStation2}
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
