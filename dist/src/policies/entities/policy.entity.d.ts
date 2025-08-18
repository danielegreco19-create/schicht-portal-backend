export declare class Policy {
    id: number;
    scope: 'global' | 'user';
    userId?: string;
    type: 'allow_shift_type' | 'deny_shift_type' | 'weekly_hours_cap' | 'min_rest_hours' | 'no_consecutive' | 'blackout' | 'vacation_blackout';
    params: any;
    active: boolean;
}
