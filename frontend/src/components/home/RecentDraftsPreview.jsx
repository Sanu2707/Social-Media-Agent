import { Link } from "react-router-dom";

function RecentDraftsPreview({ drafts }) {

    return (

        <div className="bg-white rounded-xl shadow p-6 mb-8">

            <div className="flex justify-between items-center mb-5">

                <h2 className="text-2xl font-bold">

                    📝 Recent Drafts

                </h2>

                <Link
                    to="/drafts"
                    className="text-blue-600"
                >
                    View All →
                </Link>

            </div>

            {drafts.length === 0 ? (

                <p className="text-gray-500">

                    No drafts created yet.

                </p>

            ) : (

                drafts.slice(0, 5).map((draft) => (

                    <div
                        key={draft.id}
                        className="border-b py-3"
                    >

                        <div className="font-semibold">

                            {draft.title}

                        </div>

                    </div>

                ))

            )}

        </div>

    );

}

export default RecentDraftsPreview;