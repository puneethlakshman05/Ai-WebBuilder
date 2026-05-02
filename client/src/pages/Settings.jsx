import { AccountSettingsCards, ChangePasswordCard } from "@daveyplate/better-auth-ui"

const Settings = () => {
  return (
    <div className="w-full p-4 flex flex-col justify-center items-center min-h-[90vh] gap-6 py-12">
        <AccountSettingsCards 
        classNames={{
            card: {
                base: "bg-black/10 ring ring-indigo-950 max-w-xl mx-auto",
                footer: "bg-black/10 ring ring-white/20"
            }
        }}/>
      
            <ChangePasswordCard 
            classNames={{
            card: {
                base: "bg-black/10 ring ring-indigo-950 max-w-xl mx-auto",
                footer: "bg-black/10 ring ring-white/20"
            }
        }}/>
    
    </div>
  )
}

export default Settings