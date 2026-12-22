import { Modal, Label, Arrow } from '@/components/ui';
import { asset } from '@/utils';
export default function DestinationDialog({ item, onClose }) {
  return (
    <Modal id="destination-dialog" aria-labelledby="dialog-title" open={!!item} onClose={onClose} closeLabel="Close details">
      {item && (
        <>
          <div className="dialog-photo"><img id="dialog-image" src={asset(item.id)} alt={item.alt} /></div>
          <div className="dialog-body">
            <Label dot className="dark">Sample journal entry</Label>
            <h2 id="dialog-title">{item.title}</h2><p id="dialog-description">{item.description}</p>
            <button className="btn dark-btn" onClick={onClose}>Back to the journal <Arrow /></button>
          </div>
        </>
      )}
    </Modal>
  );
}
