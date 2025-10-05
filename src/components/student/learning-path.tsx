'use client';

import { cn } from '@/lib/utils';
import { Check, CircleDot, Circle } from 'lucide-react';

interface LearningPathItem {
  name: string;
  status: 'completed' | 'current' | 'upcoming';
}

interface LearningPathProps {
  items: LearningPathItem[];
}

export function LearningPath({ items }: LearningPathProps) {
  const getIcon = (status: LearningPathItem['status']) => {
    switch (status) {
      case 'completed':
        return <Check className="h-5 w-5" />;
      case 'current':
        return <CircleDot className="h-5 w-5" />;
      case 'upcoming':
        return <Circle className="h-5 w-5" />;
    }
  };

  const getConnectorClass = (index: number) => {
    if (index === items.length - 1) return 'bg-transparent';
    const currentStatus = items[index].status;
    const nextStatus = items[index + 1].status;
    if (currentStatus === 'completed' && nextStatus === 'completed') {
      return 'bg-primary';
    }
    if (currentStatus === 'completed' && nextStatus === 'current') {
      return 'bg-gradient-to-r from-primary to-border';
    }
    return 'bg-border';
  };

  return (
    <div className="flex w-full items-center justify-between">
      {items.map((item, index) => (
        <div key={item.name} className={cn('flex items-center', index < items.length - 1 && 'flex-1')}>
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full border-2',
                item.status === 'completed' && 'border-primary bg-primary text-primary-foreground',
                item.status === 'current' && 'border-primary text-primary',
                item.status === 'upcoming' && 'border-border text-muted-foreground'
              )}
            >
              {getIcon(item.status)}
            </div>
            <p
              className={cn(
                'mt-2 text-center text-sm font-medium',
                item.status === 'upcoming' && 'text-muted-foreground'
              )}
            >
              {item.name}
            </p>
          </div>
          {index < items.length - 1 && <div className={cn('mx-4 h-1 flex-1 rounded-full', getConnectorClass(index))} />}
        </div>
      ))}
    </div>
  );
}
