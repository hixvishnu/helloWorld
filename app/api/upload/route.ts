import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];
    
    if (files.length === 0) {
      return NextResponse.json(
        { error: 'No files provided' },
        { status: 400 }
      );
    }

    // Validate files
    const validatedFiles = [];
    for (const file of files) {
      if (file.type !== 'application/pdf') {
        continue;
      }
      
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        continue;
      }
      
      validatedFiles.push({
        name: file.name,
        size: file.size,
        type: file.type
      });
    }

    if (validatedFiles.length === 0) {
      return NextResponse.json(
        { error: 'No valid PDF files found' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message: 'Files uploaded successfully',
      files: validatedFiles
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to upload files' },
      { status: 500 }
    );
  }
}