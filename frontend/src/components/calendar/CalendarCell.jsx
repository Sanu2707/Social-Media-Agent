import { useDroppable } from "@dnd-kit/core";

function CalendarCell({
    day,
    children,
}) {

    const {
        setNodeRef,
    } = useDroppable({

        id: day,

    });

    return (

        <div

            ref={setNodeRef}

            className="
            border
            rounded-lg
            min-h-[120px]
            p-2
            "

        >

            <div className="font-bold mb-2">

                {day}

            </div>

            {children}

        </div>

    );

}

export default CalendarCell;