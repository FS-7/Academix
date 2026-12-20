import { useState } from "react";
import { UserAchievements, UserCertifications, UserDetails, UserEducation, UserExperience, UserSkills } from "../components/UserAccountComponents";
import type { User, UserProfile } from "../lib/types/user-types";
import { profile_data, user_data } from "../lib/data";

function UserAccountPage() {
    const [user, setUser] = useState<User>(user_data)
    const [profile, setProfile] = useState<UserProfile>(profile_data)

    return (
        <div>
            <UserDetails user={user} profile={profile} />
            <UserSkills skills={profile?.skills} />
            <UserExperience experiences={profile?.experiences} />
            <UserEducation educations={profile?.education} />
            <UserCertifications certifications={profile?.certifications} />
            <UserAchievements achievements={profile?.achievements} />
        </div>
    );
}

export default UserAccountPage;
