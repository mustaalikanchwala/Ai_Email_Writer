


import { useState } from "react";
import "./App.css";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Paper,
  Snackbar,
  Alert,
  Fade,
  Slide,
  IconButton,
  Tooltip,
} from "@mui/material";
import axios from "axios";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import EmailIcon from "@mui/icons-material/Email";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedReply, setGeneratedReply] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!emailContent.trim()) {
      setError("Please enter email content");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/email/generate`,
        {
          emailContent,
          tone,
        }
      );

      setGeneratedReply(
        typeof response.data === "string"
          ? response.data
          : JSON.stringify(response.data)
      );
      setShowSuccess(true);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to generate reply. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedReply);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleClear = () => {
    setEmailContent("");
    setTone("");
    setGeneratedReply("");
  };

  return (
    <div className="app-container">
      <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 4, md: 6 } }}>
        <Fade in={true} timeout={800}>
          <Box className="header-section">
            <Box className="icon-wrapper">
              <AutoAwesomeIcon className="header-icon" />
            </Box>
            <Typography
              variant="h3"
              component="h1"
              className="main-title"
              sx={{
                fontSize: { xs: "1.75rem", sm: "2.5rem", md: "3rem" },
              }}
            >
              AI Email Reply Generator
            </Typography>
            <Typography
              variant="subtitle1"
              className="subtitle"
              sx={{
                fontSize: { xs: "0.875rem", sm: "1rem" },
              }}
            >
              Generate professional email replies instantly with AI
            </Typography>
          </Box>
        </Fade>

        <Slide direction="up" in={true} timeout={600}>
          <Paper elevation={6} className="main-card">
            <Box className="input-section">
              <Box className="section-header">
                <EmailIcon className="section-icon" />
                <Typography variant="h6" className="section-title">
                  Original Email
                </Typography>
              </Box>

              <TextField
                fullWidth
                multiline
                rows={6}
                variant="outlined"
                label="Paste the email you want to reply to"
                placeholder="Enter the original email content here..."
                value={emailContent}
                onChange={(e) => setEmailContent(e.target.value)}
                className="text-field"
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    transition: "all 0.3s ease",
                  },
                }}
              />

              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel className="select-label">
                  Select Tone (Optional)
                </InputLabel>
                <Select
                  value={tone}
                  label="Select Tone (Optional)"
                  onChange={(e) => setTone(e.target.value)}
                  className="select-field"
                >
                  <MenuItem value="">
                    <em>None - Auto Detect</em>
                  </MenuItem>
                  <MenuItem value="Professional">
                    💼 Professional
                  </MenuItem>
                  <MenuItem value="Friendly">🤝 Friendly</MenuItem>
                  <MenuItem value="Casual">😊 Casual</MenuItem>
                  <MenuItem value="Formal">🎩 Formal</MenuItem>
                </Select>
              </FormControl>

              <Box className="button-group">
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={!emailContent.trim() || loading}
                  className="generate-btn"
                  startIcon={
                    loading ? null : <AutoAwesomeIcon />
                  }
                  fullWidth
                >
                  {loading ? (
                    <>
                      <CircularProgress size={24} color="inherit" />
                      <span style={{ marginLeft: "12px" }}>
                        Generating...
                      </span>
                    </>
                  ) : (
                    "Generate AI Reply"
                  )}
                </Button>

                {(emailContent || generatedReply) && (
                  <Fade in={true}>
                    <Button
                      variant="outlined"
                      onClick={handleClear}
                      className="clear-btn"
                      sx={{
                        display: { xs: "none", sm: "flex" },
                      }}
                    >
                      Clear All
                    </Button>
                  </Fade>
                )}
              </Box>
            </Box>

            {generatedReply && (
              <Fade in={true} timeout={800}>
                <Box className="output-section">
                  <Box className="section-header">
                    <CheckCircleIcon className="section-icon success-icon" />
                    <Typography variant="h6" className="section-title">
                      Generated Reply
                    </Typography>
                  </Box>

                  <TextField
                    fullWidth
                    multiline
                    rows={6}
                    variant="outlined"
                    label="AI Generated Email Reply"
                    value={generatedReply}
                    InputProps={{
                      readOnly: true,
                    }}
                    className="text-field output-field"
                    sx={{ mb: 2 }}
                  />

                  <Box className="button-group">
                    <Tooltip
                      title={copySuccess ? "Copied!" : "Copy to clipboard"}
                    >
                      <Button
                        variant="contained"
                        onClick={handleCopy}
                        className="copy-btn"
                        startIcon={<ContentCopyIcon />}
                        fullWidth
                      >
                        {copySuccess ? "Copied!" : "Copy Reply"}
                      </Button>
                    </Tooltip>
                  </Box>
                </Box>
              </Fade>
            )}
          </Paper>
        </Slide>

        <Snackbar
          open={showSuccess}
          autoHideDuration={3000}
          onClose={() => setShowSuccess(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity="success"
            variant="filled"
            onClose={() => setShowSuccess(false)}
          >
            Email reply generated successfully!
          </Alert>
        </Snackbar>

        <Snackbar
          open={!!error}
          autoHideDuration={4000}
          onClose={() => setError("")}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity="error"
            variant="filled"
            onClose={() => setError("")}
          >
            {error}
          </Alert>
        </Snackbar>
      </Container>
    </div>
  );
}

export default App;
