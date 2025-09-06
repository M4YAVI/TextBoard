import { create } from "zustand"
import { persist } from "zustand/middleware"

export type Category = "phrase" | "quote" | "tweet" | "paragraph" | "monologue" | "speech"

export interface ContentItem {
  id: string
  text: string
  category: Category
  createdAt: number
}

interface Store {
  items: ContentItem[]
  addItem: (text: string, category: Category) => void
  deleteItem: (id: string) => void
  getById: (id: string) => ContentItem | undefined
  getByCategory: (category: Category) => ContentItem[]
  search: (term: string) => ContentItem[]
  random: (n: number, opts?: { excludeId?: string; preferCategory?: Category }) => ContentItem[]
}

const sampleItems: ContentItem[] = [
  {
    id: "1",
    text: "The only way to do great work is to love what you do.",
    category: "quote",
    createdAt: Date.now() - 86400000,
  },
  {
    id: "2",
    text: "Just shipped a new feature! The dopamine hit is real 🚀",
    category: "tweet",
    createdAt: Date.now() - 3600000,
  },
  {
    id: "3",
    text: "Embrace the chaos",
    category: "phrase",
    createdAt: Date.now() - 7200000,
  },
  {
    id: "4",
    text: "In the depths of winter, I finally learned that within me there lay an invincible summer. This realization came not through books or lectures, but through the quiet moments of reflection when the world seemed most hostile. It was then that I understood the true nature of resilience.",
    category: "paragraph",
    createdAt: Date.now() - 14400000,
  },
  {
    id: "5",
    text: "To be or not to be, that is the question. Whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune, or to take arms against a sea of troubles and, by opposing, end them.",
    category: "monologue",
    createdAt: Date.now() - 21600000,
  },
  {
    id: "6",
    text: "Four score and seven years ago our fathers brought forth on this continent a new nation, conceived in liberty, and dedicated to the proposition that all men are created equal.",
    category: "speech",
    createdAt: Date.now() - 28800000,
  },
  {
    id: "7",
    text: "Code is poetry",
    category: "phrase",
    createdAt: Date.now() - 36000000,
  },
  {
    id: "8",
    text: "The future belongs to those who believe in the beauty of their dreams.",
    category: "quote",
    createdAt: Date.now() - 43200000,
  },
  {
    id: "9",
    text: "Working late again but the flow state is unmatched. Sometimes the best ideas come when everyone else is asleep.",
    category: "tweet",
    createdAt: Date.now() - 50400000,
  },
  {
    id: "10",
    text: "The art of living lies not in eliminating but in growing with troubles. Life is not about waiting for the storm to pass, but learning to dance in the rain. Every challenge we face is an opportunity to discover strengths we never knew we had.",
    category: "paragraph",
    createdAt: Date.now() - 57600000,
  },
]

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (text: string, category: Category) => {
        const newItem: ContentItem = {
          id: crypto.randomUUID(),
          text: text.trim(),
          category,
          createdAt: Date.now(),
        }
        set((state) => ({ items: [newItem, ...state.items] }))
      },
      deleteItem: (id: string) => {
        set((state) => ({ items: state.items.filter((item) => item.id !== id) }))
      },
      getById: (id: string) => {
        return get().items.find((item) => item.id === id)
      },
      getByCategory: (category: Category) => {
        return get().items.filter((item) => item.category === category)
      },
      search: (term: string) => {
        const searchTerm = term.toLowerCase()
        return get().items.filter((item) => item.text.toLowerCase().includes(searchTerm))
      },
      random: (n: number, opts?: { excludeId?: string; preferCategory?: Category }) => {
        let items = get().items.filter((item) => item.id !== opts?.excludeId)

        if (opts?.preferCategory) {
          // Only return items from the preferred category
          items = items.filter((item) => item.category === opts.preferCategory)
        }

        return items.sort(() => Math.random() - 0.5).slice(0, n)
      },
    }),
    {
      name: "textboard:v1",
      onRehydrateStorage: () => (state) => {
        if (state && state.items.length === 0) {
          state.items = sampleItems
        }
      },
    },
  ),
)
