import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Box,
} from "@mui/material";

interface DeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
}

const DeleteConfirmationModal = ({
  open,
  onClose,
  onConfirm,
  loading = false,
}: DeleteModalProps) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <Box
        sx={{
          backgroundColor: "#1a1a1a",
        }}
      >
        <DialogTitle color="#ce93d8">Delete Task</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this task? This action cannot be
            undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={onClose}
            disabled={loading}
            sx={{
              backgroundColor: "#424242",
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={onConfirm}
            sx={{
              backgroundColor: "#ce93d8",
            }}
            variant="contained"
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default DeleteConfirmationModal;
