"use client";

import { useCallback, useMemo } from "react";
import { 
  useAppState, 
  type AppActions, 
  type AppState, 
  selectors, 
  type UserProfile, 
  type ThemeMode,
  type RouteName,
  type Role,
} from "./useAppState";

/**
 * A comprehensive manager hook that exposes curated selectors and composed actions
 * for the entire application. This provides a clean API for components and reduces
 * the need for components to know about the internal state structure.
 */
export function useAppStateManager() {
  // Auth state
  const auth = useAppState(selectors.auth);
  const { isAuthenticated, user, accessToken, refreshToken, loginAttempts, isLoading: authLoading } = auth;

  // Navigation state
  const navigation = useAppState(selectors.navigation);
  const { currentRoute, previousRoute, breadcrumbs, sidebarOpen, mobileMenuOpen } = navigation;

  // UI state
  const ui = useAppState(selectors.ui);
  const { theme, loadingCount, lastToast, modals, errors } = ui;

  // Admin state
  const admin = useAppState(selectors.admin);
  const { adminPanelOpen, userManagement, systemMetrics, auditLogs } = admin;

  // Financial state
  const financial = useAppState(selectors.financial);
  const { dashboardData, bookkeeping, payroll } = financial;

  // Dev state
  const dev = useAppState(selectors.dev);
  const { devMode, debugInfo, apiLogs } = dev;

  // Basic Actions
  const login = useAppState((s) => s.login);
  const logout = useAppState((s) => s.logout);
  const setAccessToken = useAppState((s) => s.setAccessToken);
  const setUser = useAppState((s) => s.setUser);
  const updateUserProfile = useAppState((s) => s.updateUserProfile);
  const incrementLoginAttempts = useAppState((s) => s.incrementLoginAttempts);
  const resetLoginAttempts = useAppState((s) => s.resetLoginAttempts);
  const setAuthLoading = useAppState((s) => s.setAuthLoading);

  const setCurrentRoute = useAppState((s) => s.setCurrentRoute);
  const setPreviousRoute = useAppState((s) => s.setPreviousRoute);
  const updateBreadcrumbs = useAppState((s) => s.updateBreadcrumbs);
  const toggleSidebar = useAppState((s) => s.toggleSidebar);
  const toggleMobileMenu = useAppState((s) => s.toggleMobileMenu);

  const setTheme = useAppState((s) => s.setTheme);
  const beginLoading = useAppState((s) => s.beginLoading);
  const endLoading = useAppState((s) => s.endLoading);
  const toast = useAppState((s) => s.toast);
  const clearToast = useAppState((s) => s.clearToast);
  const openConfirmDialog = useAppState((s) => s.openConfirmDialog);
  const closeConfirmDialog = useAppState((s) => s.closeConfirmDialog);
  const toggleModal = useAppState((s) => s.toggleModal);
  const addError = useAppState((s) => s.addError);
  const clearErrors = useAppState((s) => s.clearErrors);
  const removeError = useAppState((s) => s.removeError);

  const toggleAdminPanel = useAppState((s) => s.toggleAdminPanel);
  const setUserFilter = useAppState((s) => s.setUserFilter);
  const setUserSearch = useAppState((s) => s.setUserSearch);
  const selectUsers = useAppState((s) => s.selectUsers);
  const updateSystemMetrics = useAppState((s) => s.updateSystemMetrics);
  const addAuditLog = useAppState((s) => s.addAuditLog);

  const updateDashboardData = useAppState((s) => s.updateDashboardData);
  const addTransaction = useAppState((s) => s.addTransaction);
  const updateTransaction = useAppState((s) => s.updateTransaction);
  const deleteTransaction = useAppState((s) => s.deleteTransaction);
  const addEmployee = useAppState((s) => s.addEmployee);
  const updateEmployee = useAppState((s) => s.updateEmployee);
  const addPayrollRun = useAppState((s) => s.addPayrollRun);

  const setDevMode = useAppState((s) => s.setDevMode);
  const setDebugInfo = useAppState((s) => s.setDebugInfo);
  const setApiLogs = useAppState((s) => s.setApiLogs);
  const devQuickLogin = useAppState((s) => s.devQuickLogin);
  const devQuickAdminLogin = useAppState((s) => s.devQuickAdminLogin);
  const devQuickLogout = useAppState((s) => s.devQuickLogout);

  // Composed helpers and utilities
  const withGlobalLoading = useCallback(
    async (work: () => Promise<any>, onError?: (e: unknown) => void): Promise<any> => {
      beginLoading();
      try {
        const res = await work();
        return res;
      } catch (e) {
        onError?.(e);
        toast("error", (e as Error)?.message ?? "An error occurred");
        addError((e as Error)?.message ?? "Unknown error", currentRoute);
        return undefined;
      } finally {
        endLoading();
      }
    },
    [beginLoading, endLoading, toast, addError, currentRoute]
  );

  const navigateWithBreadcrumbs = useCallback(
    (route: RouteName, breadcrumbs?: string[]) => {
      setCurrentRoute(route);
      if (breadcrumbs) {
        updateBreadcrumbs(breadcrumbs);
      }
      
      // Auto-generate breadcrumbs based on route
      const routeBreadcrumbs: Record<RouteName, string[]> = {
        home: ["Home"],
        login: ["Auth", "Login"],
        signup: ["Auth", "Sign Up"],
        dashboard: ["Dashboard"],
        bookkeeping: ["Dashboard", "Bookkeeping"],
        payroll: ["Dashboard", "Payroll"],
        settings: ["Dashboard", "Settings"],
        privacy: ["Legal", "Privacy Policy"],
        terms: ["Legal", "Terms of Service"],
        "admin-panel": ["Admin", "Panel"],
      };
      
      if (!breadcrumbs && routeBreadcrumbs[route]) {
        updateBreadcrumbs(routeBreadcrumbs[route]);
      }
    },
    [setCurrentRoute, updateBreadcrumbs]
  );

  const hasPermission = useCallback(
    (requiredRole: Role): boolean => {
      if (!isAuthenticated || !user) return false;
      
      const roleHierarchy: Record<Role, number> = {
        guest: 0,
        user: 1,
        admin: 2,
        developer: 3,
      };
      
      return roleHierarchy[user.role] >= roleHierarchy[requiredRole];
    },
    [isAuthenticated, user]
  );

  const requireAuth = useCallback(
    (message = "Authentication required"): boolean => {
      if (!isAuthenticated) {
        toast("error", message);
        navigateWithBreadcrumbs("login");
        return false;
      }
      return true;
    },
    [isAuthenticated, toast, navigateWithBreadcrumbs]
  );

  const requireRole = useCallback(
    (role: Role, message?: string): boolean => {
      if (!requireAuth()) return false;
      
      if (!hasPermission(role)) {
        toast("error", message ?? `${role} access required`);
        return false;
      }
      return true;
    },
    [requireAuth, hasPermission, toast]
  );

  const switchTheme = useCallback(
    (next?: ThemeMode) => {
      if (next) {
        setTheme(next);
        return;
      }
      setTheme(theme === "dark" ? "light" : "dark");
    },
    [setTheme, theme]
  );

  const handleAuthSuccess = useCallback(
    async (authData: { token: string; user: UserProfile; refreshToken?: string }) => {
      try {
        login(authData);
        
        // Add audit log for login
        addAuditLog({
          userId: authData.user.id,
          action: "user_login",
          timestamp: new Date(),
          details: { 
            role: authData.user.role,
            email: authData.user.email,
          },
        });

        // Navigate based on user role
        if (authData.user.role === "admin") {
          navigateWithBreadcrumbs("dashboard", ["Admin", "Dashboard"]);
        } else {
          navigateWithBreadcrumbs("dashboard");
        }

        toast("success", `Welcome back, ${authData.user.name}!`);
      } catch (error) {
        toast("error", "Login failed. Please try again.");
        throw error;
      }
    },
    [login, addAuditLog, navigateWithBreadcrumbs, toast]
  );

  const handleLogout = useCallback(
    async () => {
      try {
        if (user) {
          addAuditLog({
            userId: user.id,
            action: "user_logout",
            timestamp: new Date(),
            details: { role: user.role },
          });
        }

        logout();
        navigateWithBreadcrumbs("home");
        toast("info", "You have been logged out");
      } catch (error) {
        toast("error", "Error during logout");
      }
    },
    [user, addAuditLog, logout, navigateWithBreadcrumbs, toast]
  );

  const manager = useMemo(
    () => ({
      // State
      auth,
      navigation,
      ui,
      admin,
      financial,
      dev,

      // Computed state
      isLoading: loadingCount > 0 || authLoading,
      isAdmin: user?.role === "admin",
      isDeveloper: user?.role === "developer",
      canAccessAdmin: hasPermission("admin"),

      // Basic actions
      login,
      logout: handleLogout,
      setAccessToken,
      setUser,
      updateUserProfile,
      incrementLoginAttempts,
      resetLoginAttempts,
      setAuthLoading,

      setCurrentRoute,
      setPreviousRoute,
      updateBreadcrumbs,
      toggleSidebar,
      toggleMobileMenu,

      setTheme,
      beginLoading,
      endLoading,
      toast,
      clearToast,
      openConfirmDialog,
      closeConfirmDialog,
      toggleModal,
      addError,
      clearErrors,
      removeError,

      toggleAdminPanel,
      setUserFilter,
      setUserSearch,
      selectUsers,
      updateSystemMetrics,
      addAuditLog,

      updateDashboardData,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addEmployee,
      updateEmployee,
      addPayrollRun,

      setDevMode,
      setDebugInfo,
      setApiLogs,
      devQuickLogin,
      devQuickAdminLogin,
      devQuickLogout,

      // Composed actions
      withGlobalLoading,
      navigateWithBreadcrumbs,
      hasPermission,
      requireAuth,
      requireRole,
      switchTheme,
      handleAuthSuccess,

      // Convenience methods
      updateUserName: (name: string) => {
        if (!user) return;
        updateUserProfile({ name });
        toast("success", "Name updated successfully");
      },

      updateUserEmail: (email: string) => {
        if (!user) return;
        updateUserProfile({ email });
        toast("success", "Email updated successfully");
      },

      toggleUserPreference: (key: keyof NonNullable<UserProfile["preferences"]>) => {
        if (!user?.preferences) return;
        updateUserProfile({
          preferences: {
            ...user.preferences,
            [key]: !user.preferences[key],
          },
        });
      },

      // Admin utilities
      bulkUserAction: (action: string, userIds: string[]) => {
        if (!requireRole("admin")) return;
        
        addAuditLog({
          userId: user!.id,
          action: `bulk_${action}`,
          timestamp: new Date(),
          details: { 
            targetUserIds: userIds,
            action,
          },
        });
        
        toast("success", `${action} applied to ${userIds.length} users`);
      },

      // Financial utilities
      calculateTotalBalance: () => {
        const income = bookkeeping.transactions
          .filter(t => t.type === "income")
          .reduce((sum, t) => sum + t.amount, 0);
        
        const expenses = bookkeeping.transactions
          .filter(t => t.type === "expense")
          .reduce((sum, t) => sum + t.amount, 0);
        
        return income - expenses;
      },

      getMonthlyExpenses: (month?: number, year?: number) => {
        const now = new Date();
        const targetMonth = month ?? now.getMonth();
        const targetYear = year ?? now.getFullYear();
        
        return bookkeeping.transactions
          .filter(t => {
            const date = new Date(t.date);
            return t.type === "expense" && 
                   date.getMonth() === targetMonth && 
                   date.getFullYear() === targetYear;
          })
          .reduce((sum, t) => sum + t.amount, 0);
      },
    }),
    [
      // Dependencies for memoization
      auth, navigation, ui, admin, financial, dev,
      loadingCount, authLoading, user,
      // Actions
      login, handleLogout, setAccessToken, setUser, updateUserProfile,
      incrementLoginAttempts, resetLoginAttempts, setAuthLoading,
      setCurrentRoute, setPreviousRoute, updateBreadcrumbs, toggleSidebar, toggleMobileMenu,
      setTheme, beginLoading, endLoading, toast, clearToast,
      openConfirmDialog, closeConfirmDialog, toggleModal,
      addError, clearErrors, removeError,
      toggleAdminPanel, setUserFilter, setUserSearch, selectUsers,
      updateSystemMetrics, addAuditLog,
      updateDashboardData, addTransaction, updateTransaction, deleteTransaction,
      addEmployee, updateEmployee, addPayrollRun,
      setDevMode, setDebugInfo, setApiLogs,
      devQuickLogin, devQuickAdminLogin, devQuickLogout,
      // Composed actions
      withGlobalLoading, navigateWithBreadcrumbs, hasPermission,
      requireAuth, requireRole, switchTheme, handleAuthSuccess,
      // Data
      bookkeeping,
    ]
  );

  return manager;
}

// Re-export types and selectors for convenience
export type { 
  AppState, 
  AppActions, 
  UserProfile, 
  ThemeMode, 
  RouteName, 
  Role,
  AuthState,
  NavigationState,
  UIState,
  AdminState,
  FinancialState,
  DevState,
} from "./useAppState";

export const appSelectors = selectors;