import { create } from 'zustand';
import { BuilderComponent, BuilderState, ComponentType, ComponentContent } from './types';

interface BuilderStore extends BuilderState {
  // Component operations
  addComponent: (type: ComponentType, content: ComponentContent) => void;
  updateComponent: (id: string, updates: Partial<BuilderComponent>) => void;
  deleteComponent: (id: string) => void;
  reorderComponents: (newOrder: BuilderComponent[]) => void;
  duplicateComponent: (id: string) => void;

  // Selection
  selectComponent: (id: string | null) => void;

  // History
  undo: () => void;
  redo: () => void;
  clearHistory: () => void;

  // Preview
  togglePreview: () => void;
  setDeviceMode: (mode: 'desktop' | 'tablet' | 'mobile') => void;

  // Import/Export
  loadTemplate: (components: BuilderComponent[]) => void;
  exportJSON: () => string;
  importJSON: (json: string) => void;
  clearAll: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

const initialState: BuilderState = {
  components: [],
  selectedComponentId: null,
  history: [[]],
  historyIndex: 0,
  previewMode: false,
  deviceMode: 'desktop',
};

export const useBuilderStore = create<BuilderStore>((set, get) => ({
  ...initialState,

  addComponent: (type, content) => {
    const newComponent: BuilderComponent = {
      id: generateId(),
      type,
      content,
      style: {},
      order: get().components.length,
    };

    set((state) => {
      const newComponents = [...state.components, newComponent];
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newComponents);

      return {
        components: newComponents,
        selectedComponentId: newComponent.id,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  updateComponent: (id, updates) => {
    set((state) => {
      const newComponents = state.components.map((comp) =>
        comp.id === id ? { ...comp, ...updates } : comp
      );

      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newComponents);

      return {
        components: newComponents,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  deleteComponent: (id) => {
    set((state) => {
      const newComponents = state.components
        .filter((comp) => comp.id !== id)
        .map((comp, index) => ({ ...comp, order: index }));

      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newComponents);

      return {
        components: newComponents,
        selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  reorderComponents: (newOrder) => {
    set((state) => {
      const reordered = newOrder.map((comp, index) => ({ ...comp, order: index }));
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(reordered);

      return {
        components: reordered,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  duplicateComponent: (id) => {
    set((state) => {
      const component = state.components.find((comp) => comp.id === id);
      if (!component) return state;

      const newComponent: BuilderComponent = {
        ...component,
        id: generateId(),
        order: state.components.length,
      };

      const newComponents = [...state.components, newComponent];
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newComponents);

      return {
        components: newComponents,
        selectedComponentId: newComponent.id,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  selectComponent: (id) => {
    set({ selectedComponentId: id });
  },

  undo: () => {
    set((state) => {
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1;
        return {
          components: state.history[newIndex],
          historyIndex: newIndex,
        };
      }
      return state;
    });
  },

  redo: () => {
    set((state) => {
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1;
        return {
          components: state.history[newIndex],
          historyIndex: newIndex,
        };
      }
      return state;
    });
  },

  clearHistory: () => {
    set((state) => ({
      history: [state.components],
      historyIndex: 0,
    }));
  },

  togglePreview: () => {
    set((state) => ({ previewMode: !state.previewMode }));
  },

  setDeviceMode: (mode) => {
    set({ deviceMode: mode });
  },

  loadTemplate: (components) => {
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(components);

      return {
        components,
        selectedComponentId: null,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  exportJSON: () => {
    return JSON.stringify(get().components, null, 2);
  },

  importJSON: (json) => {
    try {
      const components = JSON.parse(json) as BuilderComponent[];
      set((state) => {
        const newHistory = state.history.slice(0, state.historyIndex + 1);
        newHistory.push(components);

        return {
          components,
          selectedComponentId: null,
          history: newHistory,
          historyIndex: newHistory.length - 1,
        };
      });
    } catch (error) {
      console.error('Invalid JSON', error);
    }
  },

  clearAll: () => {
    set({
      components: [],
      selectedComponentId: null,
      history: [[]],
      historyIndex: 0,
    });
  },
}));
