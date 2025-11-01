"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useApp } from "@/lib/AppContext"
import { Spinner } from "@/components/ui/spinner"

export function ProjectsList() {
  const { projects, teamMembers, deleteProject, loading } = useApp()
  const [detailId, setDetailId] = useState<string | null>(null)
  const detail = useMemo(() => projects.find((p) => p.id === detailId) || null, [projects, detailId])

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Card key={project.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-lg">{project.name}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </div>
              <Badge variant={project.status === "completed" ? "default" : project.status === "paused" ? "secondary" : "outline"}>
                {project.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground">Categoría: {project.category} • Prioridad: {project.priority}</div>
              <div className="text-sm text-muted-foreground">Miembros: {project.memberIds.length}</div>
              <div className="flex items-center gap-2 justify-end">
                <Button size="sm" variant="ghost" onClick={() => setDetailId(project.id)}>
                  Ver detalles
                </Button>
                <Button size="sm" variant="destructive" disabled={loading} onClick={() => deleteProject(project.id)}>
                  {loading ? <Spinner className="h-4 w-4" /> : "Eliminar"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetailId(null)}>
        <DialogContent>
          {detail && (
            <>
              <DialogHeader>
                <DialogTitle>{detail.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-2">
                <p className="text-sm">{detail.description}</p>
                <p className="text-sm text-muted-foreground">Categoría: {detail.category}</p>
                <p className="text-sm text-muted-foreground">Prioridad: {detail.priority}</p>
                <div>
                  <p className="text-sm font-medium mb-1">Miembros asignados</p>
                  <ul className="list-disc ml-5 text-sm">
                    {detail.memberIds.length === 0 && <li className="text-muted-foreground">Sin miembros</li>}
                    {detail.memberIds.map((id) => {
                      const m = teamMembers.find((x) => x.id === id)
                      return <li key={id}>{m?.name ?? id}</li>
                    })}
                  </ul>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={() => setDetailId(null)}>Cerrar</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
