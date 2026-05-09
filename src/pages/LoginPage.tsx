import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';

import { LoadingButton } from '@components/ui';
import { FormContainer, FormInput } from '@components/forms';
import { useAuth } from '@contexts';
import { ROLES } from '@constants';

const loginSchema = z.object({
  email: z.string().min(1, 'Required').email('Invalid email'),
  password: z.string().min(1, 'Required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const handleSubmit = (values: LoginFormValues) => {
    login(
      {
        id: 'placeholder-id',
        name: values.email.split('@')[0] ?? 'User',
        email: values.email,
        role: ROLES.User,
      },
      'placeholder-token',
    );
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="border-border bg-card w-full max-w-sm rounded-lg border p-6 shadow-sm">
        <h1 className="mb-1 text-xl font-semibold">Sign in</h1>
        <p className="text-muted-foreground mb-4 text-sm">
          Wire this form to your auth API in <code>useLoginMutation</code>.
        </p>
        <FormContainer formContext={form} onSuccess={handleSubmit}>
          <FormInput<LoginFormValues>
            name="email"
            type="email"
            label="Email"
            required
            autoComplete="email"
          />
          <FormInput<LoginFormValues>
            name="password"
            type="password"
            label="Password"
            required
            autoComplete="current-password"
          />
          <LoadingButton
            type="submit"
            loading={form.formState.isSubmitting}
            className="w-full"
          >
            Sign in
          </LoadingButton>
        </FormContainer>
      </div>
    </div>
  );
}
