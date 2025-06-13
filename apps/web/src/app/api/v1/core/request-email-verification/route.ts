import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    console.log('Proxying request to Django backend:', body);
    
    // Forward the request to Django backend
    const response = await fetch('http://localhost:8000/api/v1/core/request-email-verification/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    
    console.log('Django response status:', response.status);
    
    // Handle non-JSON responses (like HTML error pages)
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();
      console.log('Django response data:', data);
      return NextResponse.json(data, { status: response.status });
    } else {
      // Handle non-JSON responses (like HTML error pages)
      const text = await response.text();
      console.error('Django returned non-JSON response:', text.substring(0, 500)); // Log first 500 chars
      return NextResponse.json(
        { error: 'Backend returned an invalid response' }, 
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error proxying request to Django backend:', error);
    return NextResponse.json(
      { error: 'Failed to process request', details: error instanceof Error ? error.message : String(error) }, 
      { status: 500 }
    );
  }
} 