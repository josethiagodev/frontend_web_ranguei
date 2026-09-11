import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function SwitchPassword() {
    return (
        <>
            <Label 
                htmlFor="airplane-mode" 
                className="lowercase text-xs font-medium text-slate-700 hover:text-blue-800"
            >
                Lembrar senha?
            </Label>
            <Switch id="airplane-mode" />
        </>
    )
}