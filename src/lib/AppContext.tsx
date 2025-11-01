"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"
import type {
	AppState,
	ID,
	Project,
	Task,
	TeamMember,
	TaskPriority,
	TaskStatus,
	SettingsState,
} from "./types"

const makeId = (): ID => Math.random().toString(36).slice(2, 10)
const now = () => new Date().toISOString()
const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms))

type AppContextType = AppState & {
	// Project ops
	createProject: (input: Omit<Project, "id" | "createdAt" | "updatedAt" | "status"> & { status?: Project["status"] }) => Promise<Project>
	updateProject: (id: ID, changes: Partial<Project>) => Promise<Project | undefined>
	deleteProject: (id: ID) => Promise<void>

	// Task ops
	createTask: (input: Omit<Task, "id">) => Promise<Task>
	updateTask: (id: ID, changes: Partial<Task>) => Promise<Task | undefined>
	deleteTask: (id: ID) => Promise<void>

	// Team ops
	createMember: (input: Omit<TeamMember, "id">) => Promise<TeamMember>
	updateMember: (id: ID, changes: Partial<TeamMember>) => Promise<TeamMember | undefined>
	deleteMember: (id: ID) => Promise<void>

	// Settings
	updateSettings: (changes: Partial<SettingsState>) => void
}

const AppContext = createContext<AppContextType | null>(null)

const seed: AppState = {
	projects: [
		{
			id: makeId(),
			name: "E-commerce Platform",
			description: "Plataforma de comercio con Next.js",
			category: "web",
			priority: "high",
			memberIds: [],
			status: "active",
			createdAt: now(),
			updatedAt: now(),
		},
		{
			id: makeId(),
			name: "Mobile App",
			description: "App React Native",
			category: "mobile",
			priority: "medium",
			memberIds: [],
			status: "paused",
			createdAt: now(),
			updatedAt: now(),
		},
	],
	tasks: [],
	teamMembers: [
		{
			id: makeId(),
			userId: "u001",
			role: "Frontend",
			name: "María García",
			email: "maria@example.com",
			position: "Frontend Dev",
			birthdate: "1996-07-12",
			phone: "+34 600 000 001",
			projectId: null,
			isActive: true,
		},
	],
	settings: { darkMode: false, notifications: true, pageSize: 5 },
	loading: false,
	error: null,
}

export function AppProvider({ children }: { children: React.ReactNode }) {
	const [state, setState] = useState<AppState>(seed)

	const withLoading = useCallback(async <T,>(fn: () => Promise<T>): Promise<T> => {
		setState((s) => ({ ...s, loading: true, error: null }))
		try {
			const result = await fn()
			return result
		} catch (e: any) {
			setState((s) => ({ ...s, error: e?.message ?? "Error desconocido" }))
			throw e
		} finally {
			setState((s) => ({ ...s, loading: false }))
		}
	}, [])

	// Projects
	const createProject: AppContextType["createProject"] = useCallback(async (input) => {
		return withLoading(async () => {
			await sleep(600)
			const proj: Project = {
				id: makeId(),
				name: input.name,
				description: input.description,
				category: input.category,
				priority: input.priority,
				memberIds: input["memberIds"] ?? [],
				status: input["status"] ?? "active",
				createdAt: now(),
				updatedAt: now(),
			}
			setState((s) => ({ ...s, projects: [proj, ...s.projects] }))
			return proj
		})
	}, [withLoading])

	const updateProject: AppContextType["updateProject"] = useCallback(async (id, changes) => {
		return withLoading(async () => {
			await sleep(400)
			let updated: Project | undefined
			setState((s) => {
				const next = s.projects.map((p) => {
					if (p.id !== id) return p
					updated = { ...p, ...changes, updatedAt: now() }
					return updated
				})
				return { ...s, projects: next }
			})
			return updated
		})
	}, [withLoading])

	const deleteProject: AppContextType["deleteProject"] = useCallback(async (id) => {
		return withLoading(async () => {
			await sleep(300)
			setState((s) => ({
				...s,
				projects: s.projects.filter((p) => p.id !== id),
				tasks: s.tasks.filter((t) => t.projectId !== id),
				teamMembers: s.teamMembers.map((m) => (m.projectId === id ? { ...m, projectId: null } : m)),
			}))
		})
	}, [withLoading])

	// Tasks
	const createTask: AppContextType["createTask"] = useCallback(async (input) => {
		return withLoading(async () => {
			await sleep(500)
			const task: Task = { id: makeId(), ...input }
			setState((s) => ({ ...s, tasks: [task, ...s.tasks] }))
			return task
		})
	}, [withLoading])

	const updateTask: AppContextType["updateTask"] = useCallback(async (id, changes) => {
		return withLoading(async () => {
			await sleep(350)
			let updated: Task | undefined
			setState((s) => {
				const next = s.tasks.map((t) => (t.id === id ? ((updated = { ...t, ...changes }), updated) : t))
				return { ...s, tasks: next }
			})
			return updated
		})
	}, [withLoading])

	const deleteTask: AppContextType["deleteTask"] = useCallback(async (id) => {
		return withLoading(async () => {
			await sleep(250)
			setState((s) => ({ ...s, tasks: s.tasks.filter((t) => t.id !== id) }))
		})
	}, [withLoading])

	// Team
	const createMember: AppContextType["createMember"] = useCallback(async (input) => {
		return withLoading(async () => {
			await sleep(400)
			const member: TeamMember = { id: makeId(), ...input }
			setState((s) => ({ ...s, teamMembers: [member, ...s.teamMembers] }))
			return member
		})
	}, [withLoading])

	const updateMember: AppContextType["updateMember"] = useCallback(async (id, changes) => {
		return withLoading(async () => {
			await sleep(300)
			let updated: TeamMember | undefined
			setState((s) => {
				const next = s.teamMembers.map((m) => (m.id === id ? ((updated = { ...m, ...changes }), updated) : m))
				return { ...s, teamMembers: next }
			})
			return updated
		})
	}, [withLoading])

	const deleteMember: AppContextType["deleteMember"] = useCallback(async (id) => {
		return withLoading(async () => {
			await sleep(200)
			setState((s) => ({ ...s, teamMembers: s.teamMembers.filter((m) => m.id !== id) }))
		})
	}, [withLoading])

	const updateSettings = useCallback((changes: Partial<SettingsState>) => {
		setState((s) => ({ ...s, settings: { ...s.settings, ...changes } }))
	}, [])

	const value = useMemo<AppContextType>(
		() => ({
			...state,
			createProject,
			updateProject,
			deleteProject,
			createTask,
			updateTask,
			deleteTask,
			createMember,
			updateMember,
			deleteMember,
			updateSettings,
		}),
		[state, createProject, updateProject, deleteProject, createTask, updateTask, deleteTask, createMember, updateMember, deleteMember, updateSettings]
	)

	return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
	const ctx = useContext(AppContext)
	if (!ctx) throw new Error("useApp must be used within AppProvider")
	return ctx
}
