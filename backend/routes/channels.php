<?php
use App\Models\Meeting;

Broadcast::channel('meeting.{meetingId}', function ($user, $meetingId) {
    return Meeting::where('meeting_id', $meetingId)->exists();
});
