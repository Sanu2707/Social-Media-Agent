import { Link } from "react-router-dom";

function Action({ to, text }) {
    return (
        <Link
            to={to}
            className="bg-blue-600 text-white rounded-lg px-6 py-4 text-center hover:bg-blue-700 transition"
        >
            {text}
        </Link>
    );
}

function QuickActions() {
    return (
        <div className="mb-8">

            <h2 className="text-2xl font-bold mb-5">
                ⚡ Quick Actions
            </h2>

            <div className="grid grid-cols-4 gap-4">

                <Action
                    to="/"
                    text="+ New Draft"
                />

                <Action
                    to="/drafts"
                    text="📄 Drafts"
                />

                <Action
                    to="/calendar"
                    text="📅 Calendar"
                />

                <Action
                    to="/dashboard"
                    text="📊 Dashboard"
                />

            </div>

        </div>
    );
}

export default QuickActions;