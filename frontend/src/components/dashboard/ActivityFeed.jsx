function ActivityFeed({
    drafts,
    schedules,
    publications,
}) {

    const activities = [

        ...drafts.map(d => ({

            id: `draft-${d.id}`,

            type: "Draft",

            message: `Created draft "${d.title}"`,

            date: d.created_at,

        })),

        ...schedules.map(s => ({

            id: `schedule-${s.id}`,

            type: "Schedule",

            message: `Scheduled ${s.platform} post`,

            date: s.created_at,

        })),

        ...publications.map(p => ({

            id: `publication-${p.id}`,

            type: "Published",

            message: `${p.platform} post published`,

            date: p.published_at,

        })),

    ];

    activities.sort(

        (a, b) =>

            new Date(b.date) -

            new Date(a.date)

    );

    return (

        <div className="bg-white rounded-xl shadow p-5">

            <h2 className="text-xl font-bold mb-4">

                Activity Feed

            </h2>

            {

                activities.slice(0,10).map(item=>(

                    <div

                        key={item.id}

                        className="border-b py-3"

                    >

                        <div className="font-semibold">

                            {item.type}

                        </div>

                        <div>

                            {item.message}

                        </div>

                        <div className="text-xs text-gray-500">

                            {

                                new Date(item.date)

                                .toLocaleString()

                            }

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default ActivityFeed;