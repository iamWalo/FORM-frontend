"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

// Response state type for form submission
type ResponseState = {
  type: "success" | "error" | null
  message: string
}

export default function Home() {
  // Form field states
  const [senderEmail, setSenderEmail] = useState("")
  const [targetEmail, setTargetEmail] = useState("")
  const [message, setMessage] = useState("")
  
  // UI states
  const [isLoading, setIsLoading] = useState(false)
  const [response, setResponse] = useState<ResponseState>({ type: null, message: "" })

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setResponse({ type: null, message: "" })

    try {
      // Send POST request to backend API
      const res = await fetch("https://mern-form-backend-production.up.railway.app/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: senderEmail,
          targetEmail: targetEmail,
          message: message,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        // Success response
        setResponse({
          type: "success",
          message: data.message || "Email sent successfully!",
        })
        // Clear form on success
        setSenderEmail("")
        setTargetEmail("")
        setMessage("")
      } else {
        // Error response from backend
        setResponse({
          type: "error",
          message: data.message || "Failed to send email. Please try again.",
        })
      }
    } catch (error) {
      // Network or other errors
      setResponse({
        type: "error",
        message: "Unable to connect to the server. Is the backend running?",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Test My Backend Email API</CardTitle>
          <CardDescription className="text-muted-foreground">
            This form sends an email using a secure backend service. 
            Enter the details below to test the API endpoint.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Sender Email Field */}
            <div className="space-y-2">
              <Label htmlFor="senderEmail">Sender Email</Label>
              <Input
                id="senderEmail"
                type="email"
                placeholder="your@email.com"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            {/* Target Email Field */}
            <div className="space-y-2">
              <Label htmlFor="targetEmail">Recipient Email</Label>
              <Input
                id="targetEmail"
                type="email"
                placeholder="recipient@email.com"
                value={targetEmail}
                onChange={(e) => setTargetEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            {/* Message Field */}
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Enter your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                disabled={isLoading}
                rows={4}
              />
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Sending..." : "Send Email"}
            </Button>

            {/* Response Message */}
            {response.type && (
              <div
                className={`p-3 rounded-md text-sm text-center ${
                  response.type === "success"
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                }`}
              >
                {response.message}
              </div>
            )}
          </form>

          {/* API Endpoint Info */}
          <div className="mt-6 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              <span className="font-medium">Endpoint:</span>{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">
                POST https://mern-form-backend-production.up.railway.app/api/leads
              </code>
            </p>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
