// Ekran rejestracji. Walidacja po stronie klienta (React Hook Form + Zod).
// Nie ma prawdziwego serwera - po poprawnej rejestracji zapisujemy profil
// (imie + email) w localStorage, zeby mozna go bylo pokazac w ustawieniach.

import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Alert,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { registerSchema, type RegisterFormValues } from "../forms/registerSchema";
import { saveUser } from "../utils/user";

export default function RegisterPage() {
  const navigate = useNavigate();
  // czy pokazac popup z bledem na gorze formularza
  const [showError, setShowError] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  // wywolywane gdy formularz jest poprawny
  function onValid(values: RegisterFormValues) {
    setShowError(false);
    // zapis profilu (bez serwera, tylko w przegladarce)
    saveUser({ name: values.name, email: values.email });
    toast.success("Rejestracja udana");
    // po rejestracji pokazujemy profil
    navigate("/profile");
  }

  // wywolywane gdy sa bledy walidacji - pokazujemy popup u gory
  function onInvalid() {
    setShowError(true);
  }

  return (
    <Box sx={{ maxWidth: 480, mx: "auto" }}>
      <Typography variant="h1" sx={{ mb: 2, textAlign: "center" }}>
        Rejestracja
      </Typography>

      {/* popup bledu na gorze - pojawia sie po nieudanej probie wyslania */}
      {showError && (
        <Alert
          severity="error"
          role="alert"
          sx={{ mb: 2 }}
          onClose={() => setShowError(false)}
        >
          Formularz zawiera bledy. Popraw zaznaczone pola.
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit(onValid, onInvalid)} noValidate>
        <Stack spacing={2}>
          <TextField
            label="Imie"
            required
            fullWidth
            {...register("name")}
            error={Boolean(errors.name)}
            helperText={errors.name?.message}
          />

          <TextField
            label="Email"
            type="email"
            required
            fullWidth
            {...register("email")}
            error={Boolean(errors.email)}
            helperText={errors.email?.message}
          />

          <TextField
            label="Haslo"
            type="password"
            required
            fullWidth
            {...register("password")}
            error={Boolean(errors.password)}
            helperText={errors.password?.message}
          />

          <TextField
            label="Powtorz haslo"
            type="password"
            required
            fullWidth
            {...register("confirmPassword")}
            error={Boolean(errors.confirmPassword)}
            helperText={errors.confirmPassword?.message}
          />

          {/* checkbox zgody - obsluzony przez Controller, bo to pole boolean */}
          <Controller
            name="acceptTerms"
            control={control}
            render={({ field }) => (
              <Box>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                  }
                  label="Akceptuje regulamin"
                />
                {errors.acceptTerms && (
                  <FormHelperText error role="alert">
                    {errors.acceptTerms.message}
                  </FormHelperText>
                )}
              </Box>
            )}
          />

          {/* przyciski jeden pod drugim, wysrodkowane */}
          <Stack spacing={1.5} alignItems="center" sx={{ pt: 1 }}>
            <Button
              type="submit"
              variant="contained"
              sx={{ width: { xs: "100%", sm: 240 } }}
            >
              Rejestruj
            </Button>
            <Button
              type="button"
              variant="text"
              onClick={() => navigate("/")}
              sx={{ width: { xs: "100%", sm: 240 } }}
            >
              Anuluj
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
