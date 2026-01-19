import { useState } from 'react';

const FilterSidebar = ({ filters, onFilterChange, isMobile, onClose }) => {
  const [expandedSections, setExpandedSections] = useState({
    occasion: true,
    color: true,
    size: true,
    fabric: true,
    price: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const filterData = {
    occasion: ['Wedding', 'Bridal', 'Reception', 'Engagement', 'Sangeet', 'Mehendi', 'Party', 'Casual', 'Festival'],
    color: ['Red', 'Maroon', 'Pink', 'Blue', 'Green', 'Gold', 'Ivory', 'Peach', 'Yellow', 'Purple'],
    size: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'Free Size'],
    fabric: ['Silk', 'Velvet', 'Georgette', 'Net', 'Cotton', 'Crepe', 'Satin', 'Organza'],
    work: ['Zari', 'Zardozi', 'Embroidery', 'Sequin', 'Printed', 'Plain'],
    price: [
      { label: 'Under ₹5,000', value: '0-5000' },
      { label: '₹5,000 - ₹10,000', value: '5000-10000' },
      { label: '₹10,000 - ₹25,000', value: '10000-25000' },
      { label: '₹25,000 - ₹50,000', value: '25000-50000' },
      { label: 'Above ₹50,000', value: '50000-999999' },
    ],
  };

  const FilterSection = ({ title, items, filterKey }) => (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => toggleSection(filterKey)}
        className="flex justify-between items-center w-full py-3"
      >
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <svg
          className={`w-5 h-5 transition-transform ${
            expandedSections[filterKey] ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {expandedSections[filterKey] && (
        <div className="space-y-2 mt-2">
          {items.map((item, index) => {
            const value = typeof item === 'object' ? item.value : item;
            const label = typeof item === 'object' ? item.label : item;
            const isChecked = filters[filterKey]?.includes(value) || false;

            return (
              <label key={index} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onFilterChange(filterKey, value)}
                  className="w-4 h-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
                />
                <span className="text-sm text-gray-700 group-hover:text-maroon-700">
                  {label}
                </span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );

  const content = (
    <div className="space-y-4">
      {/* Ready to Ship */}
      <div className="border-b border-gray-200 pb-4">
        <label className="flex items-center gap-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.readyToShip || false}
            onChange={() => onFilterChange('readyToShip', !filters.readyToShip)}
            className="w-4 h-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
          />
          <span className="font-semibold text-gray-900 group-hover:text-maroon-700">
            Ready to Ship
          </span>
        </label>
      </div>

      <FilterSection title="Occasion" items={filterData.occasion} filterKey="occasion" />
      <FilterSection title="Color" items={filterData.color} filterKey="color" />
      <FilterSection title="Size" items={filterData.size} filterKey="size" />
      <FilterSection title="Fabric" items={filterData.fabric} filterKey="fabric" />
      <FilterSection title="Work" items={filterData.work} filterKey="work" />
      <FilterSection title="Price Range" items={filterData.price} filterKey="price" />
    </div>
  );

  if (isMobile) {
    return (
      <div className="fixed inset-0 z-50 lg:hidden">
        <div className="fixed inset-0 bg-black/50" onClick={onClose} />
        <div className="fixed right-0 top-0 bottom-0 w-80 bg-white shadow-xl overflow-y-auto">
          <div className="p-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-serif font-bold text-maroon-800">Filters</h2>
              <button onClick={onClose}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {content}
            <button
              onClick={onClose}
              className="w-full mt-6 btn-primary"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-6 sticky top-24">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-serif font-bold text-maroon-800">Filters</h2>
        <button
          onClick={() => onFilterChange('clear')}
          className="text-sm text-maroon-700 hover:text-maroon-900"
        >
          Clear All
        </button>
      </div>
      {content}
    </div>
  );
};

export default FilterSidebar;
