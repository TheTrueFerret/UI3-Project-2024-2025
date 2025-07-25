import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex flex-col justify-center items-center">
      <h1>Login</h1>
      <div className="flex flex-col justify-center items-center">
        <Link href="/dashboard">temp login button</Link>
      </div>
    </div>
  );
}
