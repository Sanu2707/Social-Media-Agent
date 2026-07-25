function UpcomingSchedules({
    schedules,
}) {

    return (

        <div className="bg-white rounded-xl shadow p-5">

            <h2 className="text-xl font-bold mb-4">

                Upcoming Posts

            </h2>

            {

                schedules.map(schedule => (

                    <div
                        key={schedule.id}
                        className="border-b py-3"
                    >

                        <div className="capitalize">

                            {schedule.platform}

                        </div>

                        <div className="text-sm text-gray-500">

                            {

                                new Date(
                                    schedule.scheduled_time
                                ).toLocaleString()

                            }

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default UpcomingSchedules;