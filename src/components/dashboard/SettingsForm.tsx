"use client"

import { useState } from "react"
import { useApp } from "@/lib/AppContext"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"

export function SettingsForm() {
  const { settings, updateSettings, loading } = useApp()
  const [saved, setSaved] = useState<string | null>(null)

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault()
    updateSettings(settings)
    setSaved("Configuración guardada")
    setTimeout(() => setSaved(null), 1500)
  }

  return (
    <form onSubmit={onSave}>
      <Card>
        <CardContent className="p-6 space-y-4">
          {saved && <Alert><AlertDescription>{saved}</AlertDescription></Alert>}
          <div className="flex items-center justify-between">
            <Label>Modo oscuro</Label>
            <Switch checked={settings.darkMode} onCheckedChange={(c) => updateSettings({ darkMode: !!c })} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Notificaciones</Label>
            <Switch checked={settings.notifications} onCheckedChange={(c) => updateSettings({ notifications: !!c })} />
          </div>
          <div className="grid gap-2">
            <Label>Tamaño de página (paginación)</Label>
            <Input type="number" min={1} max={50} value={settings.pageSize}
              onChange={(e) => updateSettings({ pageSize: Math.max(1, Math.min(50, Number(e.target.value) || 1)) })} />
          </div>
          <div className="pt-2">
            <Button type="submit" disabled={loading}>{loading ? <span className="inline-flex items-center gap-2"><Spinner className="h-4 w-4" /> Guardando...</span> : "Guardar"}</Button>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
