import { createFileRoute, Link, useRouter } from "@/components/routing-compat";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  password: z.string().min(8, "At least 8 characters"),
  confirm: z.string(),
}).refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Passwords don't match" });

export const Route = createFileRoute("/auth/reset")({ component: ResetPage });

export default function ResetPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema), defaultValues: { password: "", confirm: "" },
  });
  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 400));
    toast.success("Password updated");
    router.navigate({ to: "/auth/login" });
  };
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Set a new password</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
        <div>
          <Label htmlFor="password">New password</Label>
          <Input id="password" type="password" {...register("password")} />
          {errors.password && <p className="mt-1 text-xs text-destructive">{errors.password.message}</p>}
        </div>
        <div>
          <Label htmlFor="confirm">Confirm password</Label>
          <Input id="confirm" type="password" {...register("confirm")} />
          {errors.confirm && <p className="mt-1 text-xs text-destructive">{errors.confirm.message}</p>}
        </div>
        <Button type="submit" className="w-full" disabled={isSubmitting}>Update password</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        <Link to="/auth/login" className="hover:text-foreground">Back to sign in</Link>
      </p>
    </div>
  );
}