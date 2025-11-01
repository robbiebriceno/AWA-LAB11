export type ID = string

export type ProjectStatus = "active" | "completed" | "paused"
export type TaskStatus = "pending" | "in_progress" | "completed"
export type TaskPriority = "low" | "medium" | "high" | "urgent"

export interface TeamMember {
	id: ID
	userId: string
	role: string
	name: string
	email: string
	position: string
	birthdate: string // ISO date
	phone: string
	projectId: ID | null
	isActive: boolean
}

export interface Project {
	id: ID
	name: string
	description: string
	category: string
	priority: "low" | "medium" | "high" | "urgent"
	memberIds: ID[]
	status: ProjectStatus
	createdAt: string // ISO date
	updatedAt: string // ISO date
}

export interface Task {
	id: ID
	description: string
	projectId: ID
	status: TaskStatus
	priority: TaskPriority
	userId: ID
	dateline: string // ISO date
}

export interface SettingsState {
	darkMode: boolean
	notifications: boolean
	pageSize: number
}

export interface AppState {
	projects: Project[]
	tasks: Task[]
	teamMembers: TeamMember[]
	settings: SettingsState
	loading: boolean
	error?: string | null
}

export type Updater<T> = (prev: T) => T
