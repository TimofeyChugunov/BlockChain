# Журнал выполнения задач

Итоговый проект по дисциплине «Основы технологии блокчейн». Один разработчик: Чугунов Тимофей.

Scaffold-ETH-2 (Hardhat 3, Next.js, RainbowKit, Wagmi). Пользователь добавляет задачу, просматривает общий журнал и отмечает собственную задачу выполненной. Записи открыты для чтения; изменить статус вправе только автор. Транзакции подписываются через MetaMask. Разработка рассчитана на локальную сеть Hardhat; публичный деплой не требуется.

## Запуск

Требуются Node.js >= 22.13, Corepack/Yarn 4 и MetaMask.

```bash
corepack enable
corepack yarn install
corepack yarn chain
```

В новом терминале:

```bash
corepack yarn deploy
corepack yarn start
```

Откройте http://localhost:3000. В MetaMask добавьте сеть `Localhost 8545` (RPC `http://127.0.0.1:8545`, chain ID `31337`, символ `ETH`) и импортируйте **только тестовый** аккаунт Hardhat, выведенный командой `yarn chain`. Никогда не используйте ключи реального кошелька. Кошелёк переключается на локальную сеть; страница `/` показывает журнал, `/manage` позволяет добавить и выполнить собственную задачу. Первое подтверждение в MetaMask создаёт запись, второе меняет статус. После перезапуска локальной сети разверните контракт повторно.

## Проверки

```bash
corepack yarn hardhat:test
corepack yarn next:check-types
```

Контракт: `packages/hardhat/contracts/TaskJournal.sol`. Тесты: `packages/hardhat/test/TaskJournal.ts`. Интерфейс: `packages/nextjs/app/page.tsx` и `packages/nextjs/app/manage/page.tsx`.

Контракт содержит две функции записи (`addTask`, `completeTask`), две функции чтения (`getTask`, `taskCount`), событие `TaskCompleted` и проверки длины названия, существования задачи, авторства и повторного выполнения. Состояние `false` означает «не выполнил», `true` — «выполнил». При развертывании статус всех новых задач `false`.
