import { UserProfile } from '@clerk/nextjs';

export default function ProfilePage() {
  return (
    <div className="flex items-center justify-center bg-background px-4 py-12 min-h-[calc(100vh-200px)]">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Profile Settings</h1>
          <p className="text-muted-foreground mt-2">
            Manage your account settings and preferences
          </p>
        </div>
        
        <UserProfile 
          appearance={{
            elements: {
              card: "shadow-none border",
            }
          }}
          routing="path"
          path="/profile"
        />
      </div>
    </div>
  );
}