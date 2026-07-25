function RecentPublications({
    publications,
}) {

    return (

        <div className="bg-white rounded-xl shadow p-5">

            <h2 className="text-xl font-bold mb-4">

                Recent Publications

            </h2>

            {

                publications.map(item => (

                    <div
                        key={item.id}
                        className="border-b py-3 flex justify-between"
                    >

                        <span>

                            {item.platform}

                        </span>

                        <span>

                            {item.status}

                        </span>

                    </div>

                ))

            }

        </div>

    );

}

export default RecentPublications;