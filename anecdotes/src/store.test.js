import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAnecdotes, useAnecdotesControls, useAnecdoteStore } from "./store";
import anecdoteService from "./service/anecdotes";

vi.mock("./service/anecdotes", () => ({
  default: {
    getAll: vi.fn(),
    create: vi.fn(),
    vote: vi.fn(),
    deleteAnecdote: vi.fn(),
  },
}));

const mockAnecdotes = [
  {
    content: "If it hurts, do it more often",
    id: "47145",
    votes: 2,
  },
  {
    content: "Adding manpower to a late software project makes it later!",
    id: "21149",
    votes: 4,
  },
  {
    content:
      "The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
    id: "69581",
    votes: 1,
  },
  {
    content:
      "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    id: "36975",
    votes: 0,
  },
];

describe("useAnecdoteActions", () => {
  beforeEach(() => {
    useAnecdoteStore.setState({
      anecdotes: [],
      filter: "",
    });
    vi.clearAllMocks();
  });
  it("initializes the store with anecdotes returned by the backend", async () => {
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes);
    const { result: controls } = renderHook(() => useAnecdotesControls());
    const { result: anecdotes } = renderHook(() => useAnecdotes());
    await act(async () => {
      await controls.current.initial();
    });
    expect(anecdotes.current).toEqual(expect.arrayContaining(mockAnecdotes));
    expect(anecdotes.current).toHaveLength(4);
  });

  it("displays anecdotes sorted by votes", async () => {
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes);
    const { result: controls } = renderHook(() => useAnecdotesControls());
    const { result: anecdotes } = renderHook(() => useAnecdotes());
    await act(async () => {
      await controls.current.initial();
    });
    const votes = anecdotes.current.map((a) => a.votes);
    expect(votes).toEqual([4, 2, 1, 0]);
  });

  it("filters correctly", () => {
    useAnecdoteStore.setState({ anecdotes: mockAnecdotes, filter: "an" });
    const { result } = renderHook(() => useAnecdotes());
    const ids = result.current.map((a) => a.id);
    expect(ids).toEqual(expect.arrayContaining(["36975", "21149"]));
    expect(ids).toHaveLength(2);
  });

  it("increments the vote count of an anecdote", async () => {
    useAnecdoteStore.setState({ anecdotes: mockAnecdotes, filter: "" });
    const { result: controls } = renderHook(() => useAnecdotesControls());
    const { result: anecdotes } = renderHook(() => useAnecdotes());
    const originalAnecdote = mockAnecdotes.find((a) => a.id === "36975");
    const expectedAnecdote = {
      ...originalAnecdote,
      votes: 1,
    };
    anecdoteService.vote.mockResolvedValue(expectedAnecdote);
    await act(async () => {
      await controls.current.vote("36975");
    });
    expect(anecdoteService.vote).toHaveBeenCalledTimes(1);
    expect(anecdoteService.vote).toHaveBeenCalledWith(
      "36975",
      expectedAnecdote,
    );
    const updatedAnecdote = anecdotes.current.find((a) => a.id === "36975");
    expect(updatedAnecdote.votes).toBe(1);
  });
});
