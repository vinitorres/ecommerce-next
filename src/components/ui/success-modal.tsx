"use client"

import * as React from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

// Success modal component for displaying success messages

interface SuccessModalProps {
    open: boolean
    onClose: () => void
    title?: string
    message?: string
}

export function SuccessModal({ open, onClose, title = "Success!", message = "Operation completed successfully." }: SuccessModalProps) {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                        <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
                    </div>
                    <DialogTitle className="text-center text-xl">{title}</DialogTitle>
                    <DialogDescription className="text-center text-base">
                        {message}
                    </DialogDescription>
                </DialogHeader>
                <div className="flex justify-center pt-4">
                    <Button onClick={onClose} className="w-full sm:w-auto">
                        OK
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
