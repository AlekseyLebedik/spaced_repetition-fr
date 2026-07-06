import { BrowserRouter, Routes, Route } from "react-router";
import { AuthLayout, MainLayout } from "@pages/layouts";
import Home from "@pages/Home";
import { RepetitionsPage } from "@/pages/Repetition";

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RepetitionsPage />}>
          <Route index element={<Home />} />
          <Route path="repetition" element={<RepetitionsPage />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="login" element={<div>LOGIN</div>} />
          <Route path="register" element={<div>REGISTRATION</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// async function loggingMiddleware(
//   { request, context },
//   next,
// ) {
//   console.log(
//     `${new Date().toISOString()} ${request.method} ${request.url}`,
//   );
//   const start = performance.now();
//   await next();
//   const duration = performance.now() - start;
//   console.log(
//     `${new Date().toISOString()} (${duration}ms)`,
//   );

// }

// export const clientMiddleware = [loggingMiddleware];
