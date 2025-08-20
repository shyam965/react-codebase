import React, { useState } from "react";

const Tabs = ({ tabs, defaultTab, onChange }) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0].id);

  const handleTabClick = (id) => {
    setActiveTab(id);
    if (onChange) onChange(id);
  };

  return (
    <div className="border-b border-gray-200 mb-4">
      <ul className="flex flex-wrap -mb-px text-sm font-medium text-center">
        {tabs.map((tab) => (
          <li key={tab.id} className="me-2">
            <button
              onClick={() => handleTabClick(tab.id)}
              className={`inline-flex items-center justify-center p-4 border-b-2 rounded-t-lg transition-colors ${
                activeTab === tab.id
                  ? "text-blue-600 border-blue-600"
                  : "text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300"
              }`}
            >
              {tab.icon && <span className="me-2">{tab.icon}</span>}
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tabs;
