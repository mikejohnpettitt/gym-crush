import Image from "next/image";
import Link from "next/link";

export default function Home() {

  const client_id = "b59570e6b0650033a806e1b981c3b5e0";
  const redirect_uri = "https://gym-crush.marshappynation.com/callback";
  const RANDOM_STRING = "toni";


  return (
    <>
    <div>Gym Crush</div>

    <Link href={`https://hevy.com/oauth/authorize?client_id=
      ${client_id}
      &redirect_uri=
      ${redirect_uri}
      &state=
      ${RANDOM_STRING}
      `}>Connect</Link>
    </>
  );
}
