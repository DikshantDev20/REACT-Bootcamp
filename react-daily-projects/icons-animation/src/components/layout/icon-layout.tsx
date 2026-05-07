'use client'

import { useState } from 'react';
import { IconGrid } from './icon-grid';
import { IconAction } from '../icons/icon-config';
import IconShowcaseLayout from './icon-showcase-layout';
import IconSearchBar from './search/icon-search-bar';

export default function IconLayout() {
  const [selectedIcon, setSelectedIcon] = useState<IconAction | null>(null);

  const handleIconClick = (action: IconAction) => {
    // Only open showcase if the icon has a component
    if (action.component && action.componentName) {
      setSelectedIcon(action);
    }
  };

  const handleCloseShowcase = () => {
    setSelectedIcon(null);
  };

  return (
    <div className="min-h-screen bg-background">
      
      <IconSearchBar />

      {/* Icon Grid */}
      <IconGrid onIconClick={handleIconClick} />

      {/* Icon Showcase Modal */}
      {selectedIcon && selectedIcon.component && selectedIcon.componentName && (
        <IconShowcaseLayout
          iconComponent={selectedIcon.component}
          iconName={selectedIcon.componentName}
          defaultProps={selectedIcon.defaultProps || {}}
          onClose={handleCloseShowcase}
        />
      )}
    </div>
  );
}

