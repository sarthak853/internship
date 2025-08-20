import React, { useCallback } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable'
import {
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { FiMoreVertical as FiGripVertical, FiX, FiPlus } from 'react-icons/fi'
import clsx from 'clsx'

export interface Widget {
  id: string
  type: 'kpi' | 'chart' | 'table'
  title: string
  config: Record<string, any>
  position: { x: number; y: number }
  size: { width: number; height: number }
}

interface SortableWidgetProps {
  widget: Widget
  children: React.ReactNode
  onRemove: (id: string) => void
}

const SortableWidget: React.FC<SortableWidgetProps> = ({ widget, children, onRemove }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx(
        'relative group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm',
        isDragging && 'opacity-50 z-50'
      )}
    >
      {/* Widget header with drag handle */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-medium text-gray-900 dark:text-white">
          {widget.title}
        </h3>
        <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            {...attributes}
            {...listeners}
            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-grab active:cursor-grabbing"
          >
            <FiGripVertical className="w-4 h-4" />
          </button>
          <button
            onClick={() => onRemove(widget.id)}
            className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Widget content */}
      <div className="p-4">
        {children}
      </div>
    </div>
  )
}

interface WidgetContainerProps {
  widgets: Widget[]
  onWidgetsChange: (widgets: Widget[]) => void
  onAddWidget: () => void
}

const WidgetContainer: React.FC<WidgetContainerProps> = ({
  widgets,
  onWidgetsChange,
  onAddWidget,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = widgets.findIndex((widget) => widget.id === active.id)
      const newIndex = widgets.findIndex((widget) => widget.id === over.id)

      onWidgetsChange(arrayMove(widgets, oldIndex, newIndex))
    }
  }, [widgets, onWidgetsChange])

  const handleRemoveWidget = useCallback((id: string) => {
    onWidgetsChange(widgets.filter(widget => widget.id !== id))
  }, [widgets, onWidgetsChange])

  return (
    <div className="space-y-6">
      {/* Add widget button */}
      <div className="flex justify-end">
        <button
          onClick={onAddWidget}
          className="flex items-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <FiPlus className="w-4 h-4 mr-2" />
          Add Widget
        </button>
      </div>

      {/* Widgets grid */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={widgets.map(w => w.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {widgets.map((widget) => (
              <SortableWidget
                key={widget.id}
                widget={widget}
                onRemove={handleRemoveWidget}
              >
                {/* Widget content will be rendered here based on type */}
                <div className="h-32 flex items-center justify-center text-gray-500 dark:text-gray-400">
                  {widget.type} widget content
                </div>
              </SortableWidget>
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {widgets.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            No widgets added yet. Start building your dashboard!
          </p>
          <button
            onClick={onAddWidget}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 dark:bg-primary-900/20 dark:text-primary-400 dark:hover:bg-primary-900/30 transition-colors"
          >
            <FiPlus className="w-4 h-4 mr-2" />
            Add Your First Widget
          </button>
        </div>
      )}
    </div>
  )
}

export default WidgetContainer