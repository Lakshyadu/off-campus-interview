import React from 'react'
import Link from 'next/link';

const AdminDashboard = () => {
  return (
    <main className="mx-auto min-h-[60vh] w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="animated-card rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">Talento administration</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Dashboard</h1>
        <p className="mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
          Manage the platform from your administration workspace.
        </p>
        <Link className="site-cta mt-7" href="/admin/manageuser">Manage users</Link>
      </section>
    </main>
  )
}

export default AdminDashboard;