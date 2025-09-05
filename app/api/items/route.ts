
import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for items (in a real app, you'd use a database)
let items: Array<{ id: string; name: string; description: string; createdAt: Date }> = [
  {
    id: '1',
    name: 'Sample Item 1',
    description: 'This is a sample item',
    createdAt: new Date()
  }
];

// GET /api/items - Retrieve all items
export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: items,
      count: items.length
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch items' },
      { status: 500 }
    );
  }
}

// POST /api/items - Create a new item
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Basic validation
    if (!body.name || !body.description) {
      return NextResponse.json(
        { success: false, error: 'Name and description are required' },
        { status: 400 }
      );
    }

    const newItem = {
      id: Date.now().toString(),
      name: body.name,
      description: body.description,
      createdAt: new Date()
    };

    items.push(newItem);

    return NextResponse.json(
      { success: true, data: newItem },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create item' },
      { status: 500 }
    );
  }
}
