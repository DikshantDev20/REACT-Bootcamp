// icon-config.ts

import ArrowNarrowDown from "../arrows/arrow-narrow-down";
import ArrowNarrowLeft from "../arrows/arrow-narrow-left";
import ArrowNarrowRight from "../arrows/arrow-narrow-right";
import ArrowNarrowUp from "../arrows/arrow-narrow-up";
import ChevronDown from "../arrows/chevron-down";
import ChevronLeft from "../arrows/chevron-left";
import ChevronRight from "../arrows/chevron-right";
import ChevronUp from "../arrows/chevron-up";

  
  export type IconAction = {
    id: string;
    label: string;
    icon: React.ElementType;
    variant?: "default" | "danger" | "success";
    component?: React.ComponentType<any>;
    componentName?: string;
    defaultProps?: Record<string, any>;
  };
  
  export const ICON_ACTIONS: IconAction[] = [
    { 
      id: "chevron-down", 
      label: "Chevron Down", 
      icon: ChevronDown,
      component: ChevronDown,
      componentName: "ChevronDown",
      defaultProps: { variant: 'outline', size: 64, color: '#000000', strokeWidth: 2 }
    },
    { 
      id: "chevron-up", 
      label: "Chevron Up", 
      icon: ChevronUp,
      component: ChevronUp,
      componentName: "ChevronUp",
      defaultProps: { variant: 'outline', size: 64, color: '#000000', strokeWidth: 2 }
    },
    { 
      id: "chevron-left", 
      label: "Chevron Left", 
      icon: ChevronLeft,
      component: ChevronLeft,
      componentName: "ChevronLeft",
      defaultProps: { variant: 'outline', size: 64, color: '#000000', strokeWidth: 2 }
    },
    { 
      id: "chevron-right", 
      label: "Chevron Right", 
      icon: ChevronRight,
      component: ChevronRight,
      componentName: "ChevronRight",
      defaultProps: { variant: 'outline', size: 64, color: '#000000', strokeWidth: 2 }
    },
    { 
      id: "arrow-narrow-down", 
      label: "Arrow Down", 
      icon: ArrowNarrowDown,
      component: ArrowNarrowDown,
      componentName: "ArrowNarrowDown",
      defaultProps: { variant: 'outline', size: 64, color: '#000000', strokeWidth: 2 }
    },
    { 
      id: "arrow-narrow-up", 
      label: "Arrow Up", 
      icon: ArrowNarrowUp,
      component: ArrowNarrowUp,
      componentName: "ArrowNarrowUp",
      defaultProps: { variant: 'outline', size: 64, color: '#000000', strokeWidth: 2 }
    },
    { 
      id: "arrow-narrow-left", 
      label: "Arrow Left", 
      icon: ArrowNarrowLeft,
      component: ArrowNarrowLeft,
      componentName: "ArrowNarrowLeft",
      defaultProps: { variant: 'outline', size: 64, color: '#000000', strokeWidth: 2 }
    },
    { 
      id: "arrow-narrow-right", 
      label: "Arrow Right", 
      icon: ArrowNarrowRight,
      component: ArrowNarrowRight,
      componentName: "ArrowNarrowRight",
      defaultProps: { variant: 'outline', size: 64, color: '#000000', strokeWidth: 2 }
    },
  ];
