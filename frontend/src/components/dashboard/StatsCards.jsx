function StatsCards({ stats }) {

    const cards = [

        {
            title: "Drafts",
            value: stats.drafts,
            color: "text-blue-600",
        },

        {
            title: "Scheduled",
            value: stats.scheduled,
            color: "text-yellow-600",
        },

        {
            title: "Published",
            value: stats.published,
            color: "text-green-600",
        },

    ];

    return (

        <div className="grid grid-cols-3 gap-6">

            {cards.map(card => (

                <div
                    key={card.title}
                    className="bg-white rounded-xl shadow p-6"
                >

                    <h2 className="text-gray-500">

                        {card.title}

                    </h2>

                    <p className={`text-4xl font-bold ${card.color}`}>

                        {card.value}

                    </p>

                </div>

            ))}

        </div>

    );

}

export default StatsCards;