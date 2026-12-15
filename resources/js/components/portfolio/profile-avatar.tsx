import { cn } from '@/lib/utils';

export function ProfileAvatar({
    name,
    className,
    float = false,
    loading = 'lazy',
}: {
    name: string;
    className: string;
    float?: boolean;
    loading?: 'eager' | 'lazy';
}) {
    return (
        <img
            src="/avatar.svg?v=2"
            alt={`Portrait de ${name}`}
            className={cn(className, float && 'avatar-float')}
            loading={loading}
            decoding="async"
        />
    );
}
