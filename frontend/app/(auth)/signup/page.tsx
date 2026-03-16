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
import { Login, Visibility, VisibilityOff } from "@mui/icons-material";
import KeyIcon from "@mui/icons-material/Key";
import { ChangeEvent, SubmitEvent, useState } from "react";
import { mutationHooks } from "@/src/api/mutationHooks";
import { useRouter } from "next/navigation";

const page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showError, setShowError] = useState(false);
  const { mutateAsync } = mutationHooks.useAuthSignup();
  const [errors, setErrors] = useState<any>({});
  const [form, setForm] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
    confirm_password: "",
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
  const toggleConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    let newErrors: any = {};

    if (!form.username.trim()) {
      newErrors.username = "Username cannot be empty";
    } else if (form.username.length < 3 || form.username.length > 30) {
      newErrors.username = "Username must be between 3 and 30 characters";
    } else if (form.username.includes(" ")) {
      newErrors.username = "Username cannot contain spaces";
    } else if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(form.username)) {
      newErrors.username =
        "Username must start with a letter and contain only letters, numbers, and underscores";
    }
    if (!form.name.trim()) {
      newErrors.name = "Name cannot be empty";
    }
    if (!form.email.trim()) {
      newErrors.email = "Email cannot be empty";
    }
    if (!form.password) {
      newErrors.password = "Password cannot be empty";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long";
    } else if (!/[A-Z]/.test(form.password)) {
      newErrors.password =
        "Password must contain at least one uppercase letter";
    } else if (!/[0-9]/.test(form.password)) {
      newErrors.password = "Password must contain at least one number";
    } else if (!/[a-zA-Z]/.test(form.password)) {
      newErrors.password = "Password must contain at least one alphabet";
    } else if (!/[!@#$%^&*(),.?":{}|<>_\-+=/\\[\]]/.test(form.password)) {
      newErrors.password = "Password must contain at least one special symbol";
    }

    if (form.password !== form.confirm_password) {
      newErrors.confirmPassword = "Password Do not Match";
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await mutateAsync(form);
        router.push("/login");
      } catch (err) {
        setShowError(true);
      }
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
              Signup
            </Typography>
            <div className="h-1/6 text-red-500">
              {showError && "Username or Email already exists."}
            </div>
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                placeholder="Username"
                fullWidth
                name="username"
                value={form.username}
                onChange={handleChange}
                error={!!errors.username}
                helperText={errors.username}
                sx={{ mb: 1 }}
              />

              <TextField
                placeholder="Name"
                fullWidth
                name="name"
                value={form.name}
                onChange={handleChange}
                sx={{ mb: 1 }}
              />

              <TextField
                placeholder="Email"
                fullWidth
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                sx={{ mb: 1 }}
              />

              <TextField
                placeholder="Password"
                fullWidth
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                sx={{ mb: 1 }}
                slotProps={{
                  input: {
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

              <TextField
                placeholder="Confirm Password"
                fullWidth
                name="confirm_password"
                value={form.confirm_password}
                onChange={handleChange}
                type={showConfirmPassword ? "text" : "password"}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                sx={{ mb: 1 }}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={toggleConfirmPassword} edge="end">
                          {showConfirmPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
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
                Signup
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
                router.push("/login");
              }}
            >
              Login
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
