<?php

namespace App\Observers;

use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Model;

class AuditObserver
{
    private const HIDDEN = ['password', 'remember_token', 'updated_at'];

    public function created(Model $model): void
    {
        self::record('created', $model, null, self::clean($model->getAttributes()));
    }

    public function updated(Model $model): void
    {
        $new = self::clean($model->getChanges());

        // Stock changes on every sale; stock_movements already tracks it
        unset($new['stock_quantity']);

        if (! $new) {
            return;
        }

        self::record('updated', $model, array_intersect_key($model->getOriginal(), $new), $new);
    }

    public function deleted(Model $model): void
    {
        self::record('deleted', $model, self::clean($model->getAttributes()), null);
    }

    public static function record(string $action, ?Model $model, ?array $old, ?array $new, $user = null): void
    {
        $request = request();

        AuditLog::create([
            'user_id'        => $user?->getAuthIdentifier() ?? auth()->id(),
            'action'         => $action,
            'auditable_type' => $model ? $model::class : null,
            'auditable_id'   => $model?->getKey(),
            'old_values'     => $old ?: null,
            'new_values'     => $new ?: null,
            'ip_address'     => $request->ip(),
            'user_agent'     => $request->userAgent(),
            'created_at'     => now(),
        ]);
    }

    private static function clean(array $attributes): array
    {
        return array_diff_key($attributes, array_flip(self::HIDDEN));
    }
}