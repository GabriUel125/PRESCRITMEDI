import { auth } from "./auth"

export default auth;

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/diseases/:path*", "/prescriptions/:path*", "/calendar/:path*"],
}
