import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Layout from "../components/Layout/Layout";
import DraftList from "../components/drafts/DraftList";

import {
  getDrafts,
  deleteDraft,
} from "../services/draftService";

function Drafts() {
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadDrafts();
  }, []);

  const loadDrafts = async () => {
    try {
      const data = await getDrafts();
      setDrafts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Delete this draft?"
    );

    if (!confirmed) return;

    await deleteDraft(id);

    loadDrafts();
  };

  const handleOpen = (id) => {
    navigate(`/drafts/${id}`);
  };

  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-8">
        Saved Drafts
      </h1>

      {loading ? (
        <p>Loading drafts...</p>
      ) : (
        <DraftList
          drafts={drafts}
          onDelete={handleDelete}
          onOpen={handleOpen}
        />
      )}
    </Layout>
  );
}

export default Drafts;