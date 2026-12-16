<x-app-layout>
    <x-slot name="header">
        {{-- ── Page Header ── --}}
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
            <div>
                <div style="display:flex;align-items:center;gap:.5rem;margin-bottom:.25rem;">
                    <span style="font-size:.68rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
                                 color:var(--g-mid,#2D6A4F);background:rgba(27,67,50,.07);
                                 border:1px solid rgba(27,67,50,.14);border-radius:9999px;
                                 padding:.2rem .75rem;">
                        Staff Management
                    </span>
                </div>
                <h2 style="font-family:'Playfair Display',serif;font-weight:900;font-size:1.65rem;
                            color:#1B4332;line-height:1.1;margin:0;">
                    Staff Accounts
                </h2>
                <p style="font-size:.82rem;color:#4A6058;margin-top:.25rem;">
                    Manage veterinary team, assistants, and receptionists.
                </p>
            </div>
            <a href="{{ route('admin.users.create') }}"
               style="display:inline-flex;align-items:center;gap:8px;
                      background:#1B4332;color:#A8E800;
                      font-family:'DM Sans',sans-serif;font-size:.875rem;font-weight:700;
                      padding:.72rem 1.5rem;border-radius:9999px;text-decoration:none;
                      box-shadow:0 6px 20px rgba(27,67,50,.25);
                      transition:transform .2s,box-shadow .2s;"
               onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 10px 28px rgba(27,67,50,.35)';"
               onmouseout="this.style.transform='';this.style.boxShadow='0 6px 20px rgba(27,67,50,.25)';">
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                    <path d="M12 5v14M5 12h14"/>
                </svg>
                Add Staff
            </a>
        </div>
    </x-slot>

    <style>
        :root {
            --g-deep: #1B4332;
            --g-mid:  #2D6A4F;
            --g-light:#52B788;
            --lime:   #A8E800;
            --lime2:  #C5F500;
            --cream:  #F5F8F0;
            --ink:    #111811;
            --muted:  #4A6058;
        }
        .hv-card {
            background:#fff;border:1px solid rgba(27,67,50,.09);
            border-radius:1.25rem;overflow:hidden;
            box-shadow:0 2px 12px rgba(27,67,50,.06);
        }
        .hv-input {
            font-family:'DM Sans',sans-serif;font-size:.875rem;color:var(--ink);
            background:#fff;border:1px solid rgba(27,67,50,.2);
            border-radius:.6rem;padding:.55rem .9rem;width:100%;
            transition:border-color .2s,box-shadow .2s;outline:none;
        }
        .hv-input:focus { border-color:var(--g-mid);box-shadow:0 0 0 3px rgba(45,106,79,.12); }
        .hv-select {
            font-family:'DM Sans',sans-serif;font-size:.875rem;color:var(--ink);
            background:#fff;border:1px solid rgba(27,67,50,.2);
            border-radius:.6rem;padding:.55rem .9rem;
            transition:border-color .2s;outline:none;cursor:pointer;
        }
        .hv-select:focus { border-color:var(--g-mid);box-shadow:0 0 0 3px rgba(45,106,79,.12); }
        .hv-btn-sm {
            font-family:'DM Sans',sans-serif;font-size:.78rem;font-weight:600;
            padding:.38rem .9rem;border-radius:.5rem;text-decoration:none;
            border:none;cursor:pointer;transition:all .18s;display:inline-flex;align-items:center;gap:5px;
        }
        .badge {
            display:inline-block;font-size:.68rem;font-weight:700;letter-spacing:.06em;
            text-transform:uppercase;padding:.2rem .65rem;border-radius:9999px;
        }
        .badge-admin    { background:rgba(27,67,50,.1); color:#1B4332; }
        .badge-vet      { background:rgba(82,183,136,.15); color:#1B6B42; }
        .badge-asst     { background:rgba(168,232,0,.2); color:#4A6000; }
        .badge-recept   { background:rgba(255,200,50,.15); color:#7A5500; }
        .badge-active   { background:rgba(168,232,0,.25); color:#3A5500; }
        .badge-inactive { background:rgba(200,50,50,.1); color:#8B1A1A; }

        .tbl-row { transition:background .15s; }
        .tbl-row:hover { background:rgba(27,67,50,.03); }
        .tbl-row td { padding:.9rem 1rem;border-bottom:1px solid rgba(27,67,50,.06);font-size:.875rem;vertical-align:middle; }
        .tbl-head th { padding:.75rem 1rem;font-size:.72rem;font-weight:700;letter-spacing:.07em;
                       text-transform:uppercase;color:var(--muted);background:var(--cream);
                       border-bottom:2px solid rgba(27,67,50,.1); }

        .avatar-ring {
            width:38px;height:38px;border-radius:50%;
            background:linear-gradient(135deg,var(--g-deep),var(--g-light));
            display:flex;align-items:center;justify-content:center;
            color:#A8E800;font-size:.85rem;font-weight:800;flex-shrink:0;
        }
        .avatar-img {
            width:38px;height:38px;border-radius:50%;object-fit:cover;
            border:2px solid rgba(27,67,50,.12);
        }

        /* Filter bar */
        .filter-bar {
            display:flex;flex-wrap:wrap;gap:.6rem;align-items:flex-end;padding:1.25rem 1.5rem;
            border-bottom:1px solid rgba(27,67,50,.07);background:var(--cream);
        }
        .filter-group { display:flex;flex-direction:column;gap:.3rem; }
        .filter-label { font-size:.68rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted); }
        .filter-search { min-width:220px; }

        /* Pagination */
        .page-link {
            display:inline-flex;align-items:center;justify-content:center;
            min-width:34px;height:34px;border-radius:.5rem;font-size:.8rem;font-weight:600;
            text-decoration:none;color:var(--g-deep);border:1px solid rgba(27,67,50,.15);
            transition:all .18s;background:#fff;
        }
        .page-link:hover { background:var(--g-deep);color:var(--lime);border-color:var(--g-deep); }
        .page-link.active { background:var(--g-deep);color:var(--lime);border-color:var(--g-deep); }
        .page-link.disabled { opacity:.35;pointer-events:none; }

        @media(max-width:700px){
            .hide-mobile { display:none!important; }
            .filter-search { min-width:100%; }
        }
    </style>

    <div style="padding:2rem 0;">
        <div style="max-width:1200px;margin:0 auto;padding:0 1.5rem;display:flex;flex-direction:column;gap:1.25rem;">

            {{-- Flash Messages --}}
            @if(session('success'))
            <div style="display:flex;align-items:center;gap:.75rem;padding:.85rem 1.2rem;
                        background:rgba(168,232,0,.15);border:1px solid rgba(168,232,0,.4);
                        border-radius:.85rem;color:#3A5500;font-size:.875rem;font-weight:500;">
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>
                {{ session('success') }}
            </div>
            @endif
            @if(session('error'))
            <div style="display:flex;align-items:center;gap:.75rem;padding:.85rem 1.2rem;
                        background:rgba(200,50,50,.08);border:1px solid rgba(200,50,50,.2);
                        border-radius:.85rem;color:#8B1A1A;font-size:.875rem;font-weight:500;">
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
                {{ session('error') }}
            </div>
            @endif

            {{-- Summary Stats --}}
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.85rem;">
                @php
                    $roles = ['admin','vet','assistant','receptionist'];
                    $roleLabels = ['Admin','Veterinarian','Assistant','Receptionist'];
                    $roleColors = ['badge-admin','badge-vet','badge-asst','badge-recept'];
                @endphp
                <div class="hv-card" style="padding:1.1rem 1.3rem;">
                    <div style="font-family:'Playfair Display',serif;font-size:1.9rem;font-weight:900;color:#1B4332;line-height:1;">
                        {{ $users->total() }}
                    </div>
                    <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);margin-top:4px;">Total Staff</div>
                </div>
                <div class="hv-card" style="padding:1.1rem 1.3rem;">
                    <div style="font-family:'Playfair Display',serif;font-size:1.9rem;font-weight:900;color:#1B4332;line-height:1;">
                        {{ $users->getCollection()->where('is_active',true)->count() }}
                    </div>
                    <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);margin-top:4px;">Active</div>
                </div>
                <div class="hv-card" style="padding:1.1rem 1.3rem;">
                    <div style="font-family:'Playfair Display',serif;font-size:1.9rem;font-weight:900;color:#1B4332;line-height:1;">
                        {{ $users->getCollection()->where('role','vet')->count() }}
                    </div>
                    <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);margin-top:4px;">Vets</div>
                </div>
                <div class="hv-card" style="padding:1.1rem 1.3rem;background:linear-gradient(135deg,#1B4332,#2D6A4F);">
                    <div style="font-family:'Playfair Display',serif;font-size:1.9rem;font-weight:900;color:#A8E800;line-height:1;">
                        {{ $users->getCollection()->where('is_active',false)->count() }}
                    </div>
                    <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:rgba(255,255,255,.5);margin-top:4px;">Inactive</div>
                </div>
            </div>

            {{-- Table Card --}}
            <div class="hv-card">
                {{-- Filter Bar --}}
                <form method="GET" action="{{ route('admin.users.index') }}" class="filter-bar">
                    <div class="filter-group filter-search">
                        <span class="filter-label">Search</span>
                        <div style="position:relative;">
                            <input type="text" name="search" value="{{ request('search') }}"
                                   placeholder="Name or email…"
                                   class="hv-input"
                                   style="padding-left:2.2rem;">
                            <svg style="position:absolute;left:.65rem;top:50%;transform:translateY(-50%);color:var(--muted);pointer-events:none;"
                                 width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                            </svg>
                        </div>
                    </div>
                    <div class="filter-group">
                        <span class="filter-label">Role</span>
                        <select name="role" class="hv-select">
                            <option value="">All Roles</option>
                            <option value="admin"       {{ request('role')=='admin'       ? 'selected' : '' }}>Admin</option>
                            <option value="vet"         {{ request('role')=='vet'         ? 'selected' : '' }}>Veterinarian</option>
                            <option value="assistant"   {{ request('role')=='assistant'   ? 'selected' : '' }}>Assistant</option>
                            <option value="receptionist"{{ request('role')=='receptionist'? 'selected' : '' }}>Receptionist</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <span class="filter-label">Status</span>
                        <select name="status" class="hv-select">
                            <option value="">All Status</option>
                            <option value="active"   {{ request('status')=='active'   ? 'selected' : '' }}>Active</option>
                            <option value="inactive" {{ request('status')=='inactive' ? 'selected' : '' }}>Inactive</option>
                        </select>
                    </div>
                    <div style="display:flex;gap:.5rem;align-items:flex-end;">
                        <button type="submit"
                                style="background:var(--g-deep);color:var(--lime);font-family:'DM Sans',sans-serif;
                                       font-size:.82rem;font-weight:700;padding:.55rem 1.15rem;
                                       border-radius:.6rem;border:none;cursor:pointer;
                                       display:inline-flex;align-items:center;gap:5px;transition:opacity .18s;"
                                onmouseover="this.style.opacity='.85'" onmouseout="this.style.opacity='1'">
                            <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                            Filter
                        </button>
                        @if(request()->hasAny(['search','role','status']))
                        <a href="{{ route('admin.users.index') }}"
                           style="font-family:'DM Sans',sans-serif;font-size:.82rem;font-weight:600;
                                  color:var(--muted);text-decoration:none;padding:.55rem .9rem;
                                  border:1px solid rgba(27,67,50,.2);border-radius:.6rem;transition:all .18s;"
                           onmouseover="this.style.borderColor='var(--g-mid)'" onmouseout="this.style.borderColor='rgba(27,67,50,.2)'">
                            Clear
                        </a>
                        @endif
                    </div>
                </form>

                {{-- Table --}}
                <div style="overflow-x:auto;">
                    <table style="width:100%;border-collapse:collapse;" class="tbl-head">
                        <thead>
                            <tr>
                                <th style="text-align:left;">Staff Member</th>
                                <th style="text-align:left;" class="hide-mobile">Email</th>
                                <th style="text-align:left;" class="hide-mobile">Role</th>
                                <th style="text-align:left;" class="hide-mobile">Phone</th>
                                <th style="text-align:center;">Status</th>
                                <th style="text-align:right;">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            @forelse($users as $user)
                            <tr class="tbl-row">
                                <td>
                                    <div style="display:flex;align-items:center;gap:.75rem;">
                                        @if($user->photo_path)
                                            <img src="{{ Storage::url($user->photo_path) }}" alt="" class="avatar-img">
                                        @else
                                            <div class="avatar-ring">
                                                {{ strtoupper(substr($user->first_name,0,1).substr($user->last_name,0,1)) }}
                                            </div>
                                        @endif
                                        <div>
                                            <div style="font-weight:700;color:var(--ink);">
                                                {{ $user->last_name }}, {{ $user->first_name }}
                                            </div>
                                            <div class="hide-mobile" style="font-size:.75rem;color:var(--muted);">
                                                ID #{{ $user->id }}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td class="hide-mobile" style="color:var(--muted);">{{ $user->email }}</td>
                                <td class="hide-mobile">
                                    @php
                                        $roleBadge = match($user->role) {
                                            'admin'        => 'badge-admin',
                                            'vet'          => 'badge-vet',
                                            'assistant'    => 'badge-asst',
                                            'receptionist' => 'badge-recept',
                                            default        => 'badge-admin',
                                        };
                                        $roleLabel = match($user->role) {
                                            'admin'        => 'Admin',
                                            'vet'          => 'Veterinarian',
                                            'assistant'    => 'Assistant',
                                            'receptionist' => 'Receptionist',
                                            default        => ucfirst($user->role),
                                        };
                                    @endphp
                                    <span class="badge {{ $roleBadge }}">{{ $roleLabel }}</span>
                                </td>
                                <td class="hide-mobile" style="color:var(--muted);font-size:.82rem;">
                                    {{ $user->phone ?? '—' }}
                                </td>
                                <td style="text-align:center;">
                                    @if($user->is_active)
                                        <span class="badge badge-active">Active</span>
                                    @else
                                        <span class="badge badge-inactive">Inactive</span>
                                    @endif
                                </td>
                                <td style="text-align:right;">
                                    <div style="display:flex;align-items:center;justify-content:flex-end;gap:.4rem;flex-wrap:wrap;">
                                        <a href="{{ route('admin.users.show', $user) }}"
                                           class="hv-btn-sm"
                                           style="background:rgba(27,67,50,.07);color:var(--g-deep);"
                                           onmouseover="this.style.background='rgba(27,67,50,.15)'" onmouseout="this.style.background='rgba(27,67,50,.07)'">
                                            <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                            View
                                        </a>
                                        <a href="{{ route('admin.users.edit', $user) }}"
                                           class="hv-btn-sm"
                                           style="background:rgba(168,232,0,.2);color:#3A5500;"
                                           onmouseover="this.style.background='rgba(168,232,0,.35)'" onmouseout="this.style.background='rgba(168,232,0,.2)'">
                                            <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                            Edit
                                        </a>
                                        @if($user->id !== auth()->id())
                                        <form method="POST" action="{{ route('admin.users.destroy', $user) }}"
                                              onsubmit="return confirm('Remove {{ $user->first_name }} {{ $user->last_name }}? This action is reversible.')">
                                            @csrf @method('DELETE')
                                            <button type="submit" class="hv-btn-sm"
                                                    style="background:rgba(200,50,50,.08);color:#8B1A1A;"
                                                    onmouseover="this.style.background='rgba(200,50,50,.18)'" onmouseout="this.style.background='rgba(200,50,50,.08)'">
                                                <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                                                Remove
                                            </button>
                                        </form>
                                        @endif
                                    </div>
                                </td>
                            </tr>
                            @empty
                            <tr>
                                <td colspan="6" style="text-align:center;padding:3.5rem 1rem;">
                                    <div style="display:flex;flex-direction:column;align-items:center;gap:.75rem;color:var(--muted);">
                                        <svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" style="opacity:.3;">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                        </svg>
                                        <div style="font-weight:600;color:var(--g-deep);font-size:.95rem;">No staff found</div>
                                        <div style="font-size:.82rem;">Try adjusting your filters or <a href="{{ route('admin.users.create') }}" style="color:var(--g-mid);font-weight:600;">add a new staff member</a>.</div>
                                    </div>
                                </td>
                            </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>

                {{-- Pagination --}}
                @if($users->hasPages())
                <div style="padding:1.1rem 1.5rem;display:flex;align-items:center;justify-content:space-between;
                            border-top:1px solid rgba(27,67,50,.07);flex-wrap:wrap;gap:.75rem;">
                    <div style="font-size:.8rem;color:var(--muted);">
                        Showing <strong>{{ $users->firstItem() }}</strong>–<strong>{{ $users->lastItem() }}</strong>
                        of <strong>{{ $users->total() }}</strong> staff
                    </div>
                    <div style="display:flex;gap:.35rem;">
                        @if($users->onFirstPage())
                            <span class="page-link disabled">‹</span>
                        @else
                            <a href="{{ $users->previousPageUrl() }}" class="page-link">‹</a>
                        @endif

                        @foreach($users->getUrlRange(max(1,$users->currentPage()-2), min($users->lastPage(),$users->currentPage()+2)) as $page => $url)
                            <a href="{{ $url }}" class="page-link {{ $page == $users->currentPage() ? 'active' : '' }}">{{ $page }}</a>
                        @endforeach

                        @if($users->hasMorePages())
                            <a href="{{ $users->nextPageUrl() }}" class="page-link">›</a>
                        @else
                            <span class="page-link disabled">›</span>
                        @endif
                    </div>
                </div>
                @endif
            </div>

        </div>
    </div>
</x-app-layout>