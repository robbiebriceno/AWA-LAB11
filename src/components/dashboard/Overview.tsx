"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/lib/AppContext";
import { Users, CheckCircle2, AlertCircle } from "lucide-react";

export function Overview() {
	const { projects, tasks, teamMembers } = useApp();
	const activeProjects = projects.filter((p) => p.status === "active").length;
	const completedTasks = tasks.filter((t) => t.status === "completed").length;
	const activeMembers = teamMembers.filter((m) => m.isActive).length;
	const pendingTasks = tasks.filter((t) => t.status === "pending").length;

	return (
		<div className="space-y-4">
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Proyectos Activos</CardTitle>
						<Users className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{activeProjects}</div>
						<p className="text-xs text-muted-foreground">De {projects.length} proyectos totales</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Tareas Completadas</CardTitle>
						<CheckCircle2 className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{completedTasks}</div>
						<p className="text-xs text-muted-foreground">De {tasks.length} tareas totales</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Tareas Pendientes</CardTitle>
						<AlertCircle className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{pendingTasks}</div>
						<p className="text-xs text-muted-foreground">Requieren atención</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Miembros Activos</CardTitle>
						<Users className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{activeMembers}</div>
						<p className="text-xs text-muted-foreground">De {teamMembers.length} miembros totales</p>
					</CardContent>
				</Card>
			</div>
			<Card>
				<CardHeader>
					<CardTitle>Proyectos Recientes</CardTitle>
					<CardDescription>Últimos proyectos creados o actualizados</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="space-y-4">
						{projects.slice(0, 3).map((project) => (
							<div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
								<div>
									<p className="font-medium">{project.name}</p>
									<p className="text-sm text-muted-foreground">{project.description}</p>
								</div>
								<Badge variant={project.status === "active" ? "default" : project.status === "completed" ? "secondary" : "outline"}>
									{project.status}
								</Badge>
							</div>
						))}
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
