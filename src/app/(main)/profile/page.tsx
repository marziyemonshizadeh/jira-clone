import { redirect } from "next/navigation";

import ProfileForm from "./_component/ProfileForm";
import { getUserProfileById } from "@/lib/data/userDal";
import { AUTH_ROUTES } from "@/lib/services/constants";
import { getUser } from "@/lib/utils/authUtility";

async function ProfilePage() {
  const sessionUser = await getUser();
  if (!sessionUser) {
    redirect(AUTH_ROUTES.LOGIN);
  }

  const profile = await getUserProfileById(sessionUser._id);
  if (!profile) {
    redirect(AUTH_ROUTES.LOGIN);
  }

  return <ProfileForm profile={profile} />;
}

export default ProfilePage;
