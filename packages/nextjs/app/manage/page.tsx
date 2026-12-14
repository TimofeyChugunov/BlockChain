"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useAccount } from "wagmi";
import { RainbowKitCustomConnectButton } from "~~/components/scaffold-eth";
import { useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

function OwnTask({ id, address }: { id: number; address: string }) {
  const { data } = useScaffoldReadContract({ contractName: "TaskJournal", functionName: "getTask", args: [BigInt(id)] });
  const { writeContractAsync, isMining } = useScaffoldWriteContract({ contractName: "TaskJournal" });
  const [message, setMessage] = useState("");
  if (!data || data[1].toLowerCase() !== address.toLowerCase()) return null;
  const complete = async () => {
    setMessage("Ожидание подписи и подтверждения…");
    try {
      const tx = await writeContractAsync({ functionName: "completeTask", args: [BigInt(id)] });
      setMessage(tx ? "Успех: задача отмечена как выполненная." : "Транзакция не отправлена.");
    } catch (error) { setMessage(`Ошибка: ${error instanceof Error ? error.message.split("\n")[0] : "транзакция отклонена"}`); }
  };
  return <li className="rounded-2xl border border-base-300 p-5"><div className="flex items-center justify-between gap-4"><div><span className="text-xs opacity-60">#{id}</span><p className="font-semibold">{data[0]}</p></div>{data[2] ? <span className="badge badge-success">Выполнил</span> : <button disabled={isMining} onClick={complete} className="btn btn-primary btn-sm">{isMining ? "Обработка…" : "Отметить выполненной"}</button>}</div>{message && <p role="status" className="mt-3 text-sm">{message}</p>}</li>;
}

export default function Manage() {
  const { address } = useAccount();
  const { data: count } = useScaffoldReadContract({ contractName: "TaskJournal", functionName: "taskCount" });
  const { writeContractAsync, isMining } = useScaffoldWriteContract({ contractName: "TaskJournal" });
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const add = async (event: FormEvent) => {
    event.preventDefault();
    const normalizedTitle = title.trim();
    const titleBytes = new TextEncoder().encode(normalizedTitle).length;
    if (titleBytes === 0 || titleBytes > 120) { setMessage("Ошибка: название должно содержать от 1 до 120 байт в UTF-8."); return; }
    setMessage("Ожидание подписи и подтверждения…");
    try {
      const tx = await writeContractAsync({ functionName: "addTask", args: [normalizedTitle] });
      if (tx) { setTitle(""); setMessage("Успех: задача добавлена."); } else setMessage("Транзакция не отправлена.");
    } catch (error) { setMessage(`Ошибка: ${error instanceof Error ? error.message.split("\n")[0] : "транзакция отклонена"}`); }
  };
  return <main className="mx-auto w-full max-w-4xl grow px-5 py-12"><Link href="/" className="link">← К журналу</Link><h1 className="mt-5 text-4xl font-bold">Управление задачами</h1><p className="mt-3 opacity-70">Добавьте задачу и отметьте её после выполнения. Изменять статус может только автор записи.</p>
    {!address ? <div className="my-8 rounded-2xl border border-base-300 bg-base-200 p-6"><p className="mb-4">Подключите MetaMask, чтобы подписывать транзакции.</p><RainbowKitCustomConnectButton /></div> : <><form onSubmit={add} className="my-8 rounded-2xl bg-base-200 p-6"><label htmlFor="task-title" className="mb-3 block font-semibold">Новая задача</label><div className="flex flex-wrap gap-3"><input id="task-title" className="input input-bordered min-w-64 flex-1" value={title} onChange={e => setTitle(e.target.value)} maxLength={120} placeholder="Например, подготовить отчёт" /><button className="btn btn-primary" disabled={isMining}>{isMining ? "Обработка…" : "Добавить"}</button></div><p className="mt-2 text-xs opacity-60">От 1 до 120 байт в UTF-8. Подтверждение в кошельке обязательно.</p>{message && <p role="status" className="mt-3 text-sm">{message}</p>}</form><h2 className="mb-4 text-2xl font-bold">Мои задачи</h2><ul className="space-y-3">{Array.from({ length: Number(count ?? 0n) }, (_, id) => <OwnTask key={id} id={id} address={address} />)}</ul></>}
  </main>;
}
