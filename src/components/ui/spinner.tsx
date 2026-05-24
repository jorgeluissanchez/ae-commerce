import { cn } from "@/core/lib/utils";
import { Spinner as CoreSpinner } from "@/core/components/ui/spinner";

type SpinnerProps = React.ComponentProps<typeof CoreSpinner> & {
	size?: "sm" | "md" | "lg";
};

const sizeClasses = {
	sm: "size-4",
	md: "size-5",
	lg: "size-8",
} as const;

export function Spinner({ size = "md", className, ...props }: SpinnerProps) {
	return <CoreSpinner className={cn(sizeClasses[size], className)} {...props} />;
}