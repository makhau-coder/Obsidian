import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import MenuItemCard from "../../components/cards/MenuItemCard.jsx";
import PageHeader from "../../components/common/PageHeader.jsx";
import Modal from "../../components/common/Modal.jsx";
import MenuItemForm from "../../components/forms/MenuItemForm.jsx";
import Loader from "../../components/common/Loader.jsx";
import ServerErrorPage from "../ServerErrorPage.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { getMenuItemsByRestro, createMenuItem, editMenuItem, deleteMenuItem } from "../../api/restro.api.js";

const FORM_ID = "menu-item-form";

// Read values out of the named form
function readForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return {};
  const data = new FormData(form);
  return {
    item_name:        data.get("item_name"),
    item_description: data.get("item_description"),
    item_price:       data.get("item_price"),
    is_available:     data.get("is_available") === "on",
  };
}

export default function MenuPage() {
  const { currentUser } = useAuth();
  const restroId = currentUser?.restro_id;
  const queryClient = useQueryClient();

  const [addOpen, setAddOpen]     = useState(false);
  const [editItem, setEditItem]   = useState(null); // holds the item being edited

  // ── Fetch menu ──────────────────────────────────────────────────────────────
  const { data, isLoading, isError } = useQuery({
    queryKey: ["merchantMenu", restroId],
    queryFn:  () => getMenuItemsByRestro(restroId),
    enabled:  !!restroId,
    retry:    false,
  });

  const invalidate = () => queryClient.invalidateQueries(["merchantMenu", restroId]);

  // ── Add ──────────────────────────────────────────────────────────────────────
  const addMutation = useMutation({
    mutationFn: (data) => createMenuItem({ ...data, restro_id: restroId }),
    onSuccess:  () => { invalidate(); setAddOpen(false); },
    retry:      false,
  });

  // ── Edit ─────────────────────────────────────────────────────────────────────
  const editMutation = useMutation({
    mutationFn: (data) => editMenuItem(editItem.item_id, data),
    onSuccess:  () => { invalidate(); setEditItem(null); },
    retry:      false,
  });

  // ── Delete ───────────────────────────────────────────────────────────────────
  const deleteMutation = useMutation({
    mutationFn: (itemId) => deleteMenuItem(itemId),
    onSuccess:  invalidate,
    retry:      false,
  });

  if (isLoading) return <Loader />;
  if (isError)   return <ServerErrorPage />;

  const items = data?.menuItems || [];

  return (
    <div className="page-container py-8">
      <PageHeader
        title="Menu"
        subtitle={items.length + " dishes on the board"}
        action={
          <button className="btn btn-primary" onClick={() => setAddOpen(true)}>
            + Add menu item
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <MenuItemCard
            key={item.item_id}
            item={item}
            actions={
              <>
                <button
                  className="btn btn-ghost"
                  onClick={() => setEditItem(item)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => deleteMutation.mutate(item.item_id)}
                  disabled={deleteMutation.isPending}
                >
                  Delete
                </button>
              </>
            }
          />
        ))}
      </div>

      {/* ── Add Modal ── */}
      <Modal
        title="Add menu item"
        confirmLabel="Save item"
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onConfirm={() => addMutation.mutate(readForm(FORM_ID))}
        isPending={addMutation.isPending}
      >
        {addOpen && <MenuItemForm formId={FORM_ID} />}
      </Modal>

      {/* ── Edit Modal ── */}
      <Modal
        title="Edit menu item"
        confirmLabel="Save changes"
        open={!!editItem}
        onClose={() => setEditItem(null)}
        onConfirm={() => editMutation.mutate(readForm(FORM_ID))}
        isPending={editMutation.isPending}
      >
        {editItem && <MenuItemForm formId={FORM_ID} item={editItem} />}
      </Modal>
    </div>
  );
}
