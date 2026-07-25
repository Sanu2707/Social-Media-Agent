function WeekHeader() {

    const days = [

        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",

    ];

    return (

        <div className="grid grid-cols-7 gap-2 mb-2">

            {

                days.map(day => (

                    <div
                        key={day}
                        className="
                        text-center
                        font-bold
                        text-gray-700
                        py-2
                        "
                    >

                        {day}

                    </div>

                ))

            }

        </div>

    );

}

export default WeekHeader;