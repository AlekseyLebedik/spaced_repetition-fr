import { BrowserRouter, Routes, Route } from "react-router";
import { AuthLayout, MainLayout } from "@pages/layouts";
import Home from "@pages/Home"

function Router(){
return <Routes>
    <Route element={<MainLayout/>}>
    <Route index element={<Home />} />
    </Route>
  

  <Route element={<AuthLayout />}>
    <Route path="login" element={<Login />} />
    <Route path="register" element={<Register />} />
  </Route>

</Routes>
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

