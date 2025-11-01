"use client"

import { useState } from "react"
import { useApp } from "@/lib/AppContext"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"

export function TeamManager() {
  const { teamMembers, projects, createMember, updateMember, deleteMember, loading } = useApp()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    userId: "",
    role: "",
    name: "",
    email: "",
    position: "",
    birthdate: "",
    phone: "",
    projectId: "none" as string | null,
    isActive: true,
  })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.userId || !form.name || !form.email) {
      setError("userId, name y email son obligatorios")
      return
    }
  await createMember({ ...form, projectId: form.projectId === "none" ? null : form.projectId })
  setForm({ userId: "", role: "", name: "", email: "", position: "", birthdate: "", phone: "", projectId: "none", isActive: true })
    setOpen(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)}>Nuevo Miembro</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((m) => (
          <Card key={m.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{m.name}</p>
                  <p className="text-sm text-muted-foreground">{m.email}</p>
                  <p className="text-xs text-muted-foreground">{m.position}</p>
                </div>
                <div className="space-x-2">
                  <Badge variant={m.isActive ? "default" : "secondary"}>{m.isActive ? "Activo" : "Inactivo"}</Badge>
                  <Button size="sm" variant="outline" onClick={() => updateMember(m.id, { isActive: !m.isActive })}>{m.isActive ? "Desactivar" : "Activar"}</Button>
                  <Button size="sm" variant="destructive" disabled={loading} onClick={() => deleteMember(m.id)}>{loading ? <Spinner className="h-4 w-4" /> : "Eliminar"}</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {teamMembers.length === 0 && <p className="text-sm text-muted-foreground">No hay miembros</p>}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[560px]">
          <form onSubmit={submit}>
            <DialogHeader>
              <DialogTitle>Nuevo miembro</DialogTitle>
            </DialogHeader>
            {error && (
              <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>
            )}
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="grid gap-2 col-span-1"><Label>userId*</Label><Input value={form.userId} onChange={(e) => setForm({ ...form, userId: e.target.value })} /></div>
              <div className="grid gap-2 col-span-1"><Label>role</Label><Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} /></div>
              <div className="grid gap-2 col-span-1"><Label>name*</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div className="grid gap-2 col-span-1"><Label>email*</Label><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div className="grid gap-2 col-span-1"><Label>position</Label><Input value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} /></div>
              <div className="grid gap-2 col-span-1"><Label>birthdate</Label><Input type="date" value={form.birthdate} onChange={(e) => setForm({ ...form, birthdate: e.target.value })} /></div>
              <div className="grid gap-2 col-span-1"><Label>phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
              <div className="grid gap-2 col-span-1">
                <Label>project</Label>
                <Select value={form.projectId || "none"} onValueChange={(v) => setForm({ ...form, projectId: v })}>
                  <SelectTrigger><SelectValue placeholder="Sin asignar" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Sin asignar</SelectItem>
                    {projects.map((p) => (<SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
              <Button type="submit" disabled={loading}>{loading ? <span className="inline-flex items-center gap-2"><Spinner className="h-4 w-4" /> Guardando...</span> : "Guardar"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
