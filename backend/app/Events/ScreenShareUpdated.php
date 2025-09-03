<?php
class ScreenShareUpdated implements ShouldBroadcast
{
    public $meetingId, $isSharing;

    public function __construct($meetingId, $isSharing)
    {
        $this->meetingId = $meetingId;
        $this->isSharing = $isSharing;
    }

    public function broadcastOn()
    {
        return new Channel("meeting.{$this->meetingId}");
    }

    public function broadcastAs()
    {
        return 'ScreenShareUpdated';
    }
}
