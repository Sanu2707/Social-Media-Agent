function Card({ title, value }) {
    return (
        <div className="bg-white rounded-xl shadow p-6">

            <div className="text-gray-500 text-sm">
                {title}
            </div>

            <div className="text-3xl font-bold mt-2">
                {value}
            </div>

        </div>
    );
}

function WorkspaceStats({ stats }) {

    return (

        <div className="mb-8">

            <h2 className="text-2xl font-bold mb-5">

                📊 Workspace Overview

            </h2>

            <div className="grid grid-cols-3 gap-6">

                <Card
                    title="Drafts"
                    value={stats?.drafts ?? 0}
                />

                <Card
                    title="Scheduled"
                    value={stats?.scheduled ?? 0}
                />

                <Card
                    title="Published"
                    value={stats?.published ?? 0}
                />

            </div>

        </div>

    );

}

export default WorkspaceStats;