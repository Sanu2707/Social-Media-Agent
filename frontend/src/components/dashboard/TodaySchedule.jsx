function TodaySchedule({

    schedules,

}) {

    const today = new Date();

    const todaySchedules = schedules.filter(

        schedule => {

            const date =

                new Date(

                    schedule.scheduled_time

                );

            return (

                date.toDateString() ===

                today.toDateString()

            );

        }

    );

    return (

        <div className="bg-white rounded-xl shadow p-5">

            <h2 className="text-xl font-bold mb-4">

                Today's Schedule

            </h2>

            {

                todaySchedules.length === 0

                ?

                <p>

                    No posts today

                </p>

                :

                todaySchedules.map(schedule=>(

                    <div

                        key={schedule.id}

                        className="border-b py-3"

                    >

                        <div className="capitalize">

                            {schedule.platform}

                        </div>

                        <div>

                            {

                                new Date(

                                    schedule.scheduled_time

                                )

                                .toLocaleTimeString()

                            }

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default TodaySchedule;