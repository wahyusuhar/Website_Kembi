import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import kembiLogo from "@assets/generated_images/kembi_organization_logo.png";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    console.log("Login attempt:", data);
    
    // Mock login logic
    if (data.username === "admin" && data.password === "admin") {
      toast({
        title: "Login Berhasil",
        description: "Selamat datang kembali, Admin!",
      });
      setLocation("/admin/dashboard");
    } else {
      toast({
        variant: "destructive",
        title: "Login Gagal",
        description: "Username atau password salah.",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="absolute inset-0 overflow-hidden z-0">
         <div className="absolute -top-1/2 -right-1/2 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-3xl" />
         <div className="absolute -bottom-1/2 -left-1/2 w-[1000px] h-[1000px] bg-blue-400/10 rounded-full blur-3xl" />
      </div>

      <Card className="w-full max-w-md shadow-2xl relative z-10 border-t-4 border-t-primary">
        <CardHeader className="space-y-4 flex flex-col items-center text-center pb-2">
          <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-2 shadow-inner">
            <img src={kembiLogo} alt="Logo" className="w-16 h-16 object-contain" />
          </div>
          <div>
            <CardTitle className="text-2xl font-heading font-bold text-primary">KEMBI Admin</CardTitle>
            <CardDescription>Masuk untuk mengelola website</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username" 
                placeholder="Masukkan username" 
                {...form.register("username")} 
                className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary"
              />
              {form.formState.errors.username && (
                <p className="text-xs text-red-500">{form.formState.errors.username.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="Masukkan password" 
                {...form.register("password")} 
                className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary"
              />
              {form.formState.errors.password && (
                <p className="text-xs text-red-500">{form.formState.errors.password.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 mt-2">
              Masuk Dashboard
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center border-t pt-4 bg-gray-50/50 rounded-b-xl">
          <a href="/" className="text-xs text-gray-500 hover:text-primary transition-colors">
            &larr; Kembali ke Beranda
          </a>
        </CardFooter>
      </Card>
    </div>
  );
}
