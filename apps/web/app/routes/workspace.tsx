import { useState } from "react";
import { Form, useActionData, useNavigation } from "@remix-run/react";
import { json, type ActionFunctionArgs } from "@remix-run/node";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { ThemeToggle } from "~/components/theme-toggle";
import { CheckCircle, Loader2, Users, Briefcase, Settings } from "lucide-react";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const workspaceName = formData.get("workspaceName") as string;

  if (!workspaceName || workspaceName.trim().length === 0) {
    return json({ error: "Workspace name is required" }, { status: 400 });
  }

  if (workspaceName.trim().length < 3) {
    return json({ error: "Workspace name must be at least 3 characters long" }, { status: 400 });
  }

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));

  return json({ 
    success: true, 
    workspaceName: workspaceName.trim(),
    message: `Workspace "${workspaceName.trim()}" created successfully!`
  });
}

export default function Workspace() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Briefcase className="h-8 w-8 text-slate-900 dark:text-slate-100" />
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Workspace
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Welcome Section */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              Create Your Workspace
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Set up your workspace to get started with your projects and collaborate with your team.
            </p>
          </div>

          {/* Workspace Creation Form */}
          <Card className="shadow-lg border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">New Workspace</CardTitle>
              <CardDescription>
                Choose a name for your workspace. This will be visible to all team members.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Form method="post" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="workspaceName" className="text-sm font-medium">
                    Workspace Name
                  </Label>
                  <Input
                    id="workspaceName"
                    name="workspaceName"
                    type="text"
                    placeholder="Enter workspace name..."
                    required
                    className="h-12 text-base"
                    disabled={isSubmitting}
                  />
                </div>

                {actionData?.error && (
                  <div className="p-3 rounded-md bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                    <p className="text-sm text-red-600 dark:text-red-400">
                      {actionData.error}
                    </p>
                  </div>
                )}

                {actionData?.success && (
                  <div className="p-3 rounded-md bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <p className="text-sm text-green-600 dark:text-green-400">
                        {actionData.message}
                      </p>
                    </div>
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full h-12 text-base font-medium"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating Workspace...
                    </>
                  ) : (
                    "Create Workspace"
                  )}
                </Button>
              </Form>
            </CardContent>
          </Card>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Team Collaboration
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Invite team members and collaborate on projects in real-time.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0">
              <CardContent className="pt-6">
                <Briefcase className="h-12 w-12 mx-auto mb-4 text-green-600 dark:text-green-400" />
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Project Management
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Organize your projects and track progress with powerful tools.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0">
              <CardContent className="pt-6">
                <Settings className="h-12 w-12 mx-auto mb-4 text-purple-600 dark:text-purple-400" />
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Customization
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Customize your workspace to match your workflow and preferences.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}