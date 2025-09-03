<?php

namespace App\Http\Controllers;

use App\Models\Meeting;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Broadcast;
use App\Events\UserJoinedMeeting;
use App\Events\UserLeftMeeting;
use App\Events\ScreenShareUpdated;

class MeetingController extends Controller
{
    public function create(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
        ]);

        $meeting = Meeting::create([
            'title' => $request->title,
            'host_id' => Auth::id(),
            'status' => 'active',
            'start_time' => now(),
            'screen_sharer_id' => null
        ]);

        return response()->json($meeting);
    }

    public function join(Meeting $meeting): JsonResponse
    {
        if ($meeting->status !== 'active') {
            return response()->json(['message' => 'Meeting is not active'], 400);
        }

        // Vérifier si l'utilisateur n'est pas déjà dans la réunion
        if (!$meeting->participants()->where('user_id', Auth::id())->exists()) {
            $meeting->participants()->attach(Auth::id());

            // Diffuser l'événement de connexion
            broadcast(new UserJoinedMeeting(
                $meeting->id,
                Auth::id(),
                [
                    'name' => Auth::user()->name,
                    'isHost' => Auth::id() === $meeting->host_id
                ]
            ));
        }

        return response()->json([
            'meeting' => $meeting->load('participants'),
            'isHost' => Auth::id() === $meeting->host_id,
            'currentScreenSharer' => $meeting->screen_sharer_id
        ]);
    }

    public function leave(Meeting $meeting): JsonResponse
    {
        $meeting->participants()->detach(Auth::id());

        // Si c'était le partager d'écran qui quitte
        if ($meeting->screen_sharer_id === Auth::id()) {
            $meeting->update(['screen_sharer_id' => null]);
            broadcast(new ScreenShareUpdated($meeting->id, false));
        }

        broadcast(new UserLeftMeeting($meeting->id, Auth::id()));

        return response()->json(['message' => 'Successfully left the meeting']);
    }

    public function startScreenShare(Meeting $meeting): JsonResponse
    {
        // Vérifier si quelqu'un partage déjà son écran
        if ($meeting->screen_sharer_id && $meeting->screen_sharer_id !== Auth::id()) {
            return response()->json(['message' => 'Someone else is already sharing their screen'], 400);
        }

        $meeting->update(['screen_sharer_id' => Auth::id()]);
        broadcast(new ScreenShareUpdated($meeting->id, true));

        return response()->json(['message' => 'Screen sharing started']);
    }

    public function stopScreenShare(Meeting $meeting): JsonResponse
    {
        // Vérifier si c'est bien l'utilisateur qui partage qui arrête le partage
        if ($meeting->screen_sharer_id !== Auth::id()) {
            return response()->json(['message' => 'You are not the current screen sharer'], 400);
        }

        $meeting->update(['screen_sharer_id' => null]);
        broadcast(new ScreenShareUpdated($meeting->id, false));

        return response()->json(['message' => 'Screen sharing stopped']);
    }

    public function list(): JsonResponse
    {
        $meetings = Meeting::with('participants')
            ->where('status', 'active')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($meetings);
    }
}