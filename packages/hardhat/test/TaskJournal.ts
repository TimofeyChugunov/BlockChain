import { expect } from "chai";
import { network } from "hardhat";
import type { Abi_TaskJournal } from "../generated/abis/TaskJournal.js";
import { loadAndExecuteDeploymentsFromFiles } from "../rocketh/environment.js";

const { provider, networkHelpers, ethers } = await network.create();

async function fixture() {
  const env = await loadAndExecuteDeploymentsFromFiles({ provider });
  const { address, abi } = env.get<Abi_TaskJournal>("TaskJournal");
  const journal = await ethers.getContractAt(abi, address);
  const [author, stranger] = await ethers.getSigners();
  return { journal, author, stranger };
}

describe("TaskJournal", function () {
  it("добавляет задачу со статусом 'не выполнил'", async function () {
    const { journal, author } = await networkHelpers.loadFixture(fixture);
    await journal.addTask("Подготовить отчёт");
    expect(await journal.taskCount()).to.equal(1n);
    expect(await journal.getTask(0)).to.deep.equal(["Подготовить отчёт", author.address, false]);
  });

  it("после выполнения меняет статус и испускает событие", async function () {
    const { journal, author } = await networkHelpers.loadFixture(fixture);
    await journal.addTask("Сдать проект");
    await expect(journal.completeTask(0)).to.emit(journal, "TaskCompleted").withArgs(0n, author.address);
    expect((await journal.getTask(0))[2]).to.equal(true);
  });

  it("не разрешает чужому адресу отмечать задачу", async function () {
    const { journal, stranger } = await networkHelpers.loadFixture(fixture);
    await journal.addTask("Проверить код");
    await expect(journal.connect(stranger).completeTask(0)).to.be.revertedWith("Only author");
    expect((await journal.getTask(0))[2]).to.equal(false);
  });

  it("отклоняет пустое название и повторное выполнение", async function () {
    const { journal } = await networkHelpers.loadFixture(fixture);
    await expect(journal.addTask("")).to.be.revertedWith("Invalid title length");
    await journal.addTask("Тест");
    await journal.completeTask(0);
    await expect(journal.completeTask(0)).to.be.revertedWith("Already completed");
  });

  it("ограничивает длину названия в байтах UTF-8 и проверяет ID", async function () {
    const { journal } = await networkHelpers.loadFixture(fixture);
    await expect(journal.addTask("а".repeat(61))).to.be.revertedWith("Invalid title length");
    await expect(journal.getTask(0)).to.be.revertedWith("Task not found");
    await expect(journal.completeTask(0)).to.be.revertedWith("Task not found");
  });
});
