"use client"

import { useSyncExternalStore } from "react"

const storageKey = "krill-demo-email"
const listeners = new Set<() => void>()
let currentEmail: string | null | undefined

function subscribe(listener: () => void) {
	listeners.add(listener)
	return () => { listeners.delete(listener) }
}

function readEmail() {
	if (currentEmail !== undefined) return currentEmail
	try {
		return window.sessionStorage.getItem(storageKey)
	} catch {
		return null
	}
}

export function useDemoEmail() {
	return useSyncExternalStore(subscribe, readEmail, () => null)
}

export function setDemoEmail(email: string | null) {
	currentEmail = email
	try {
		if (email === null) window.sessionStorage.removeItem(storageKey)
		else window.sessionStorage.setItem(storageKey, email)
	} catch {
		// Keep the demo available for this page session when storage is blocked.
	}
	listeners.forEach((listener) => listener())
}
