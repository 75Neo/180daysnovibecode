export const difficultyLabel: Record<string, string> = {
  de: "Dễ",
  "trung-binh": "Trung bình",
  kho: "Khó",
  "chuyen-gia": "Chuyên gia",
};

export const difficultyColor: Record<string, "success" | "info" | "warning" | "error"> = {
  de: "success",
  "trung-binh": "info",
  kho: "warning",
  "chuyen-gia": "error",
};

export const categoryLabel: Record<string, string> = {
  algorithm: "Thuật toán",
  "data-structure": "Cấu trúc dữ liệu",
  "design-pattern": "Design pattern",
  "canvas-game": "Canvas 2D & thuật toán",
  fundamentals: "Nền tảng",
};

export const phases = [
  {
    from: 1,
    to: 21,
    title: "Khởi động",
    icon: "i-lucide-sprout",
    accent: "var(--pi-mint)",
    desc: "Mảng động, linked list, stack, queue, BST, sắp xếp, tìm kiếm bằng C/C++, kèm SOLID, Strategy, Observer. Chốt bằng benchmark sắp xếp.",
  },
  {
    from: 22,
    to: 64,
    title: "Mở rộng nền tảng",
    icon: "i-lucide-boxes",
    accent: "var(--pi-blue)",
    desc: "Heap, hash table, trie, Bloom filter, Union-Find, LRU cache, đồ thị BFS/DFS/Dijkstra, nhập môn ML/crypto và loạt pattern Factory, Command, Template.",
  },
  {
    from: 65,
    to: 125,
    title: "Nâng cao & Patterns",
    icon: "i-lucide-brain",
    accent: "var(--pi-coral)",
    desc: "Quy hoạch động, tối ưu SA/GA, mạng nơ-ron, Transformer, cùng các pattern C++/Java như State, Proxy, MVC, SimUDuck, Pizza Store, Interpreter và Visitor.",
  },
  {
    from: 126,
    to: 150,
    title: "App thực tế",
    icon: "i-lucide-terminal",
    accent: "var(--pi-butter)",
    desc: "Tự dựng autocomplete, search engine, rate limiter, top-k stream, cache, DB index, chat bảo mật và trình soạn thảo có undo bằng C++/Java.",
  },
  {
    from: 151,
    to: 180,
    title: "Canvas, Flappy Bird & về đích",
    icon: "i-lucide-sparkles",
    accent: "var(--pi-blue)",
    desc: "Áp dụng thuật toán & design pattern lên Canvas 2D (BFS/A*, Spatial Grid, Command Undo, Object Pool, Double Buffer) và một game Flappy Bird gọn nhẹ, rồi ôn phỏng vấn và demo day.",
  },
];

export function stemOf(entry: Record<string, unknown>): string {
  return (
    String(entry.stem ?? entry.path ?? "")
      .split("/")
      .pop() ?? ""
  );
}
