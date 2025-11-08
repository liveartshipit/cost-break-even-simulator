import { create } from 'zustand';

export interface FixedCost {
  id: string;
  name: string;
  amount: number;
}

export interface VariableCost {
  id: string;
  name: string;
  costPerUnit: number;
}

interface AppState {
  // Sidebar state
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  
  // Navigation
  currentView: 'dashboard' | 'cost-inputs' | 'chart' | 'exports' | 'learning';
  setCurrentView: (view: 'dashboard' | 'cost-inputs' | 'chart' | 'exports' | 'learning') => void;
  
  // Cost data
  fixedCosts: FixedCost[];
  variableCosts: VariableCost[];
  revenuePerUnit: number;
  
  // Actions
  addFixedCost: (cost: FixedCost) => void;
  updateFixedCost: (id: string, cost: Partial<FixedCost>) => void;
  removeFixedCost: (id: string) => void;
  
  addVariableCost: (cost: VariableCost) => void;
  updateVariableCost: (id: string, cost: Partial<VariableCost>) => void;
  removeVariableCost: (id: string) => void;
  
  setRevenuePerUnit: (revenue: number) => void;
  
  // Computed values
  getTotalFixedCosts: () => number;
  getTotalVariableCostPerUnit: () => number;
  getBreakEvenUnits: () => number;
  
  // Live feed data
  liveFeedPrice: number | null;
  setLiveFeedPrice: (price: number | null) => void;
  
  // Theme
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  sidebarCollapsed: false,
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  
  currentView: 'dashboard',
  setCurrentView: (view) => set({ currentView: view }),
  
  fixedCosts: [
    { id: '1', name: 'Rent', amount: 5000 },
    { id: '2', name: 'Salaries', amount: 15000 },
    { id: '3', name: 'Insurance', amount: 2000 },
  ],
  variableCosts: [
    { id: '1', name: 'Raw Materials', costPerUnit: 10 },
    { id: '2', name: 'Packaging', costPerUnit: 2 },
  ],
  revenuePerUnit: 50,
  
  addFixedCost: (cost) => set((state) => ({
    fixedCosts: [...state.fixedCosts, cost],
  })),
  
  updateFixedCost: (id, cost) => set((state) => ({
    fixedCosts: state.fixedCosts.map((c) => c.id === id ? { ...c, ...cost } : c),
  })),
  
  removeFixedCost: (id) => set((state) => ({
    fixedCosts: state.fixedCosts.filter((c) => c.id !== id),
  })),
  
  addVariableCost: (cost) => set((state) => ({
    variableCosts: [...state.variableCosts, cost],
  })),
  
  updateVariableCost: (id, cost) => set((state) => ({
    variableCosts: state.variableCosts.map((c) => c.id === id ? { ...c, ...cost } : c),
  })),
  
  removeVariableCost: (id) => set((state) => ({
    variableCosts: state.variableCosts.filter((c) => c.id !== id),
  })),
  
  setRevenuePerUnit: (revenue) => set({ revenuePerUnit: revenue }),
  
  getTotalFixedCosts: () => {
    const state = get();
    return state.fixedCosts.reduce((sum, cost) => sum + cost.amount, 0);
  },
  
  getTotalVariableCostPerUnit: () => {
    const state = get();
    return state.variableCosts.reduce((sum, cost) => sum + cost.costPerUnit, 0);
  },
  
  getBreakEvenUnits: () => {
    const state = get();
    const totalFixed = state.getTotalFixedCosts();
    const totalVariable = state.getTotalVariableCostPerUnit();
    const revenue = state.revenuePerUnit;
    
    if (revenue <= totalVariable) return 0;
    return Math.ceil(totalFixed / (revenue - totalVariable));
  },
  
  liveFeedPrice: null,
  setLiveFeedPrice: (price) => set({ liveFeedPrice: price }),
  
  darkMode: false,
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
}));
