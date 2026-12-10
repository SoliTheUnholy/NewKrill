"use client"

import { useState } from "react"
import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover"
import { Smile } from "lucide-react"
import { Card } from "@/components/ui/card"
import {
	EmojiPicker,
	EmojiPickerContent,
	EmojiPickerSearch,
	EmojiPickerFooter,
} from "@/components/ui/emoji-picker"
import { createSubdomainAction } from "@/app/actions"
import { rootDomain } from "@/lib/utils"

type CreateState = {
	error?: string
	success?: boolean
	subdomain?: string
	icon?: string
}

function SubdomainInput({ defaultValue }: { defaultValue?: string }) {
	return (
		<div className="space-y-2">
			<Label htmlFor="subdomain">Subdomain</Label>
			<InputGroup>
				<InputGroupInput
					id="subdomain"
					name="subdomain"
					placeholder="your-subdomain"
					defaultValue={defaultValue}
					required
				/>
				<InputGroupAddon align="inline-end">
					.{rootDomain}
				</InputGroupAddon>
			</InputGroup>
		</div>
	)
}

function IconPicker({
	icon,
	setIcon,
	defaultValue,
}: {
	icon: string
	setIcon: (icon: string) => void
	defaultValue?: string
}) {
	const [isPickerOpen, setIsPickerOpen] = useState(false)

	const handleEmojiSelect = ({ emoji }: { emoji: string }) => {
		setIcon(emoji)
		setIsPickerOpen(false)
	}

	return (
		<div className="space-y-2">
			<Label htmlFor="icon">Icon</Label>
			<div className="flex flex-col gap-2">
				<input
					type="hidden"
					name="icon"
					value={icon}
					required
				/>
				<div className="flex items-center gap-2">
					<Card className="flex-1 flex flex-row items-center justify-between p-2 rounded-md">
						<div className="min-w-[40px] min-h-[40px] flex items-center pl-[14px] select-none">
							{icon ? (
								<span className="text-3xl">{icon}</span>
							) : (
								<span className="text-sm font-normal text-muted-foreground">
									No icon selected
								</span>
							)}
						</div>
						<Popover
							open={isPickerOpen}
							onOpenChange={setIsPickerOpen}
						>
							<PopoverTrigger
								render={
									<Button
										type="button"
										variant="outline"
										size="sm"
										className="ml-auto rounded-sm"
										onClick={() => setIsPickerOpen(!isPickerOpen)}
									>
										<Smile className="h-4 w-4 mr-2" />
										Select Emoji
									</Button>
								}
							></PopoverTrigger>
							<PopoverContent
								className="p-0 w-[256px]"
								align="end"
								sideOffset={5}
							>
								<EmojiPicker
									className="h-[300px] w-[256px]"
									defaultValue={defaultValue}
									onEmojiSelect={handleEmojiSelect}
								>
									<EmojiPickerSearch />
									<EmojiPickerContent />
									<EmojiPickerFooter />
								</EmojiPicker>
							</PopoverContent>
						</Popover>
					</Card>
				</div>
				<p className="text-xs text-muted-foreground">
					Select an emoji to represent your subdomain
				</p>
			</div>
		</div>
	)
}

export function SubdomainForm() {
	const [icon, setIcon] = useState("")

	const [state, action, isPending] = useActionState<CreateState, FormData>(
		createSubdomainAction,
		{},
	)

	return (
		<form
			action={action}
			className="space-y-4"
		>
			<SubdomainInput defaultValue={state?.subdomain} />

			<IconPicker
				icon={icon}
				setIcon={setIcon}
				defaultValue={state?.icon}
			/>

			{state?.error && (
				<div className="text-sm text-destructive">{state.error}</div>
			)}

			<Button
				type="submit"
				className="w-full"
				disabled={isPending || !icon}
			>
				{isPending ? "Creating..." : "Create Subdomain"}
			</Button>
		</form>
	)
}
