'use client'

import useSWR from 'swr'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, FolderOpen, Zap, Code2 } from 'lucide-react'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function DashboardPage() {
  const { data: projects } = useSWR('/api/projects', fetcher)

  const projectCount = Array.isArray(projects) ? projects.length : 0

  return (
    <div className="p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Welcome back. Here is an overview of your workspace.
          </p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/builder/new">
            <Plus className="h-4 w-4" />
            New Project
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Projects</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{projectCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Generations Used</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground">of 5 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Current Plan</CardTitle>
            <Code2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">Free</div>
            <Link href="/pricing" className="text-xs text-primary hover:underline">
              Upgrade
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent projects */}
      <div className="mt-12">
        <h2 className="text-lg font-semibold text-foreground">Recent Projects</h2>
        {!projects || projectCount === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
            <FolderOpen className="mb-4 h-10 w-10 text-muted-foreground/50" />
            <p className="text-muted-foreground">No projects yet</p>
            <p className="mt-1 text-sm text-muted-foreground/70">
              Create your first project to get started
            </p>
            <Button className="mt-6 gap-2" asChild>
              <Link href="/builder/new">
                <Plus className="h-4 w-4" />
                Create Project
              </Link>
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(projects as Array<{ id: string; name: string; description: string | null; updated_at: string }>).slice(0, 6).map((project) => (
              <Link key={project.id} href={`/builder/${project.id}`}>
                <Card className="cursor-pointer transition-colors hover:border-primary/30">
                  <CardHeader>
                    <CardTitle className="text-base">{project.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description || 'No description'}
                    </p>
                    <p className="mt-3 text-xs text-muted-foreground/70">
                      Updated {new Date(project.updated_at).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
