import { Link } from "react-router-dom";

function QuickActions() {

    return (

        <div className="bg-white rounded-xl shadow p-5">

            <h2 className="text-xl font-bold mb-4">

                Quick Actions

            </h2>

            <div className="space-y-3">

                <Link

                    to="/"

                    className="block bg-blue-600 text-white rounded-lg p-3 text-center"

                >

                    + New Draft

                </Link>

                <Link

                    to="/drafts"

                    className="block bg-gray-200 rounded-lg p-3 text-center"

                >

                    View Drafts

                </Link>

                <Link

                    to="/calendar"

                    className="block bg-green-600 text-white rounded-lg p-3 text-center"

                >

                    Open Calendar

                </Link>

            </div>

        </div>

    );

}

export default QuickActions;