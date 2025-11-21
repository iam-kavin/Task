import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Paper,
  IconButton,
  useTheme,
} from "@mui/material";
import { AlertTriangle, X } from "lucide-react";

interface DeleteConfirmationProps {
  post?: { title: string; body: string };
  onConfirm?: () => void;
  onCancel?: () => void;
  open?: boolean;
}

const DeleteConfirmation = ({
  post,
  onConfirm,
  onCancel,
  open = true,
}: DeleteConfirmationProps) => {
  const theme = useTheme();

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          maxHeight: "90vh",
        },
      }}
      BackdropProps={{
        sx: {
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 1,
          padding: theme.spacing(2, 2, 0, 2),
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <AlertTriangle size={20} color={theme.palette.error.main} />
          <Typography
            variant="h6"
            component="h3"
            color={theme.palette.error.main}
          >
            Delete Post
          </Typography>
        </Box>
        <IconButton
          onClick={onCancel}
          size="small"
          aria-label="Close dialog"
          sx={{
            padding: 0.5,
            borderRadius: 1,
          }}
        >
          <X size={16} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ padding: theme.spacing(2) }}>
        <Typography variant="body1" paragraph>
          Are you sure you want to delete this post?
        </Typography>

        <Paper
          variant="outlined"
          sx={{
            padding: 2,
            marginBottom: 2,
            borderLeft: `3px solid ${theme.palette.primary.main}`,
            backgroundColor: theme.palette.background.default,
          }}
        >
          <Typography variant="subtitle1" component="strong" gutterBottom>
            {post?.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {post?.body.substring(0, 100)}...
          </Typography>
        </Paper>
      </DialogContent>

      <DialogActions sx={{ padding: theme.spacing(0, 2, 2, 2) }}>
        <Button
          onClick={onCancel}
          variant="outlined"
          color="inherit"
          sx={{ textTransform: "none" }}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          sx={{ textTransform: "none" }}
        >
          Delete Post
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmation;
