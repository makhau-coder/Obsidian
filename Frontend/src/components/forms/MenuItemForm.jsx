import { useState, useEffect } from "react";
import FormField from "./FormField.jsx";

export default function MenuItemForm({ item, formId }) {
  const [available, setAvailable] = useState(item?.is_available ?? true);

  // Sync availability when switching between different items (edit mode)
  useEffect(() => {
    setAvailable(item?.is_available ?? true);
  }, [item]);

  return (
    <form id={formId} className="flex flex-col gap-4">
      <FormField label="Item name" name="item_name" value={item?.item_name || ""} />
      <div>
        <label className="field-label">Description</label>
        <textarea
          className="input-field"
          name="item_description"
          rows={3}
          placeholder="Description"
          defaultValue={item?.item_description || ""}
        />
      </div>
      <FormField label="Price" name="item_price" value={item?.item_price || ""} />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="is_available"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
        />
        Available
      </label>
    </form>
  );
}
