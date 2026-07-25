import { useDraggable } from "@dnd-kit/core";

function ScheduleEvent({ event }) {

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
    } = useDraggable({

        id: event.id,

    });

    const style = transform
        ? {
              transform:
                  `translate3d(${transform.x}px, ${transform.y}px, 0)`,
          }
        : undefined;

    return (

        <div

            ref={setNodeRef}

            style={style}

            {...listeners}

            {...attributes}

            className="
            cursor-grab
            bg-blue-100
            rounded
            p-2
            mb-2
            "

        >

            {event.platform}

        </div>

    );

}

export default ScheduleEvent;