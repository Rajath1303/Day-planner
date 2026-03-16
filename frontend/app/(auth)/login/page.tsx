"use client";
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import KeyIcon from "@mui/icons-material/Key";
import { ChangeEvent, SubmitEvent, useState } from "react";
import { mutationHooks } from "@/src/api/mutationHooks";
import { useRouter } from "next/navigation";

const page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showError, setShowError] = useState(false);
  const { mutateAsync } = mutationHooks.useAuthSignin();
  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });
  const router = useRouter();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement, Element>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await mutateAsync(form);
      router.push("/");
    } catch (e) {
      setShowError(true);
    }
  };
  return (
    <div className="h-lvh w-lvw flex items-center p-10">
      <div className="flex h-3/4 w-full">
        <div className="w-1/2 bg-black text-white rounded-lg px-15 pt-30">
          <Typography
            variant="h2"
            fontWeight={700}
            sx={{ lineHeight: 1, mb: 10 }}
          >
            Planly
          </Typography>
          <Typography
            variant="h4"
            fontWeight={700}
            sx={{ lineHeight: 1, color: "#ce93d8" }}
          >
            AI-powered daily planner that intelligently organizes tasks and
            schedules your day.
          </Typography>
        </div>
        <div className="w-1/2 p-10 flex items-center">
          <div>
            <Typography
              variant="h3"
              fontWeight={700}
              sx={{ lineHeight: 1, mb: 5 }}
            >
              Login
            </Typography>
            <div className="h-1/6 text-red-500">
              {showError && "Username or Password doesn't match."}
            </div>
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                placeholder="Email or Username"
                name="identifier"
                variant="outlined"
                value={form.identifier}
                onChange={handleChange}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <AccountCircle />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{ mb: 1 }}
              />
              <TextField
                fullWidth
                placeholder="Password"
                name="password"
                margin="normal"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <KeyIcon />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={togglePassword} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{ mt: 2 }}
              >
                Login
              </Button>
            </Box>
            <Button
              fullWidth
              color="primary"
              sx={{
                backgroundColor: "#ce93d8",
                mt: 2,
              }}
              onClick={() => {
                router.push("/signup");
              }}
            >
              Signup
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
