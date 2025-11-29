<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Todo;
use Illuminate\Http\Request;

class TodoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = $request->user()->todos()->with('category');

        // Filter by search
        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        // Filter by status
        if ($request->has('status')) {
            $completed = $request->status === 'completed';
            $query->where('completed', $completed);
        }

        // Filter by category
        if ($request->has('category_id') && $request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        // Sort by due date
        if ($request->has('sort') && $request->sort === 'due_date') {
            $query->orderByRaw('due_date IS NULL, due_date ASC');
        } else {
            $query->latest();
        }

        return response()->json($query->paginate(10));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date_format:Y-m-d\TH:i',
            'category_id' => 'nullable|exists:categories,id',
        ]);

        $todo = $request->user()->todos()->create($validated);

        return response()->json($todo->load('category'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Todo $todo)
    {
        $this->authorize('view', $todo);
        return response()->json($todo->load('category'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Todo $todo)
    {
        $this->authorize('update', $todo);

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'completed' => 'sometimes|boolean',
            'due_date' => 'nullable|date_format:Y-m-d\TH:i',
            'category_id' => 'nullable|exists:categories,id',
        ]);

        $todo->update($validated);

        return response()->json($todo->load('category'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Todo $todo)
    {
        $this->authorize('delete', $todo);
        $todo->delete();
        return response()->json(['message' => 'Todo deleted successfully']);
    }

    /**
     * Toggle the completed status of a todo.
     */
    public function toggleComplete(Todo $todo)
    {
        $this->authorize('update', $todo);
        $todo->update(['completed' => !$todo->completed]);
        return response()->json($todo->load('category'));
    }
}
