"use client";

import Link from "next/link";
import { useScaffoldReadContract } from "~~/hooks/scaffold-eth";

function TaskRow({ id }: { id: number }) {
  const { data, isLoading } = useScaffoldReadContract({ contractName: "TaskJournal", functionName: "getTask", args: [BigInt(id)] });
  if (isLoading || !data) return <li className="rounded-2xl bg-base-200 p-5">Загрузка задачи #{id}…</li>;
  return (
    <li className="flex items-center justify-between gap-5 rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
      <div className="min-w-0"><p className="text-xs opacity-60">ЗАДАЧА #{id}</p><p className="break-words text-lg font-semibold">{data[0]}</p><p className="break-all text-xs opacity-60">Автор: {data[1]}</p></div>
      <span className={`badge badge-lg shrink-0 ${data[2] ? "badge-success" : "badge-warning"}`}>{data[2] ? "Выполнил" : "Не выполнил"}</span>
    </li>
  );
}

export default function Home() {
  const { data: count, isLoading, error } = useScaffoldReadContract({ contractName: "TaskJournal", functionName: "taskCount" });
  const total = Number(count ?? 0n);
  return <main className="mx-auto w-full max-w-4xl grow px-5 py-12">
    <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">Учебный DApp</p><h1 className="text-4xl font-bold">Журнал выполнения задач</h1><p className="mt-3 opacity-70">Статусы записаны в локальном блокчейне и доступны для просмотра каждому.</p></div><Link href="/manage" className="btn btn-primary">Управлять задачами</Link></div>
    <div className="mb-6 rounded-2xl bg-base-200 p-5"><span className="text-sm opacity-70">Всего задач</span><p className="text-3xl font-bold">{isLoading ? "…" : total}</p></div>
    {error && <p className="alert alert-error">Не удалось прочитать контракт. Запустите локальную сеть и разверните контракт.</p>}
    {!isLoading && total === 0 && !error && <p className="rounded-2xl border border-dashed border-base-300 p-8 text-center">Задач пока нет. Создайте первую запись.</p>}
    <ul className="space-y-3">{Array.from({ length: total }, (_, id) => <TaskRow key={id} id={id} />)}</ul>
  </main>;
}
