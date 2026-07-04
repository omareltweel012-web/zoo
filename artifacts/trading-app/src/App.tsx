import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import GatePage from "@/pages/gate";
import PasscodePage from "@/pages/passcode";
import SelectPage from "@/pages/select";
import RegisterPage from "@/pages/register";
import Register2Page from "@/pages/register2";
import RechargePage from "@/pages/recharge";
import ChangePasscodePage from "@/pages/change-passcode";
import ReceiptPage from "@/pages/receipt";
import DashboardPage from "@/pages/dashboard";
import WithdrawPage from "@/pages/withdraw";
import WithdrawalFeesPage from "@/pages/withdrawal-fees";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={GatePage} />
      <Route path="/passcode" component={PasscodePage} />
      <Route path="/select" component={SelectPage} />
      <Route path="/register" component={RegisterPage} />
      <Route path="/register2" component={Register2Page} />
      <Route path="/recharge" component={RechargePage} />
      <Route path="/change-passcode" component={ChangePasscodePage} />
      <Route path="/receipt" component={ReceiptPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/withdraw" component={WithdrawPage} />
      <Route path="/withdrawal-fees" component={WithdrawalFeesPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
