import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Forward the request to Django backend
    const response = await fetch('http://localhost:8000/api/v1/core/register/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    
    // Get the response data
    const data = await response.json();
    
    // Return the response with the same status code
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Error proxying registration to Django backend:', error);
    return NextResponse.json(
      { error: 'Failed to process registration' }, 
      { status: 500 }
    );
  }
} 