
import React from 'react';
import { WorkItem } from '../types';

interface WorkCardProps {
  item: WorkItem;
  onClick: (item: WorkItem) => void;
}

const WorkCard: React.FC<WorkCardProps> = ({ item, onClick }) => {
  return (
    <div 
      className="group cursor-pointer overflow-hidden bg-white"
      onClick={() => onClick(item)}
    >
      <div className="aspect-[3/4] overflow-hidden bg-gray-100">
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="py-4 space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="font-serif-classic text-xl">{item.title}</h3>
          <span className="text-[10px] uppercase tracking-widest text-gray-400 mt-2">{item.date}</span>
        </div>
        <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {item.tags.map(tag => (
            <span key={tag} className="text-[10px] bg-gray-100 px-2 py-0.5 rounded-full text-gray-600">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkCard;
