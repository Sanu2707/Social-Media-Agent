function RecentDrafts({ drafts }) {

    return (

        <div className="bg-white rounded-xl shadow p-5">

            <h2 className="text-xl font-bold mb-4">

                Recent Drafts

            </h2>

            {

                drafts.map(draft => (

                    <div
                        key={draft.id}
                        className="border-b py-3"
                    >

                        {draft.title}

                    </div>

                ))

            }

        </div>

    );

}

export default RecentDrafts;