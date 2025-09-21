# Bank Statement Converter

A modern web application that converts PDF bank statements to CSV or Excel format using AI-powered extraction.

## Features

- **PDF Processing**: Extract text from both regular and scanned PDFs
- **AI-Powered Extraction**: Uses OpenAI or DeepSeek API to intelligently parse bank statements
- **Multiple Export Formats**: Export to CSV or Excel (XLSX)
- **Transaction Management**: 
  - Sort and filter transactions
  - Search by description
  - Filter by date range
  - View transaction summaries
- **Modern UI**: Clean, responsive interface built with shadcn/ui
- **Real-time Processing**: Visual feedback with progress indicators
- **Error Handling**: Comprehensive error messages and recovery options

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** for type safety
- **shadcn/ui** for UI components
- **Tailwind CSS** for styling
- **pdf-parse** for PDF text extraction
- **Tesseract.js** for OCR on scanned PDFs
- **OpenAI/DeepSeek API** for intelligent data extraction
- **React Dropzone** for file uploads
- **xlsx** for Excel generation
- **papaparse** for CSV operations

## Prerequisites

- Node.js 18+ and npm

## Installation

1. Clone the repository:
```bash
cd bank-statement-converter
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Upload PDFs**: Drag and drop bank statement PDFs or click to browse
2. **Processing**: The app will automatically:
   - Extract text from the PDF
   - Send it to AI for analysis
   - Parse transactions with dates, descriptions, amounts, and categories
3. **Review**: View extracted transactions in the sortable table
4. **Export**: Download as CSV or Excel file

## API Configuration

The application uses DeepSeek AI for transaction extraction. The API key is configured server-side in the `.env.local` file for security.

To configure the API key:
1. Create a `.env.local` file in the project root
2. Add: `DEEPSEEK_API_KEY=your-api-key-here`

## File Processing

The application uses a two-step approach for PDF processing:

1. **Text Extraction**: First attempts to extract text using pdf-parse
2. **OCR Fallback**: If text extraction fails or yields poor results, falls back to Tesseract.js OCR

## Export Options

- **CSV**: Standard comma-separated values format
- **Excel**: XLSX format with auto-sized columns
- Both formats include transaction date, description, type, amount, balance, and category

## Development

### Project Structure

```
/app
├── page.tsx          # Main application page
├── layout.tsx        # Root layout
└── api/              # API routes
    ├── upload/       # File upload endpoint
    ├── process/      # PDF processing endpoint
    └── download/     # Export endpoints

/components
├── FileUploader.tsx      # Drag-and-drop upload component
└── TransactionTable.tsx  # Transaction display table

/lib
├── pdf-processor.ts  # PDF text extraction utilities
├── ai-extractor.ts   # AI integration for data extraction
└── export-utils.ts   # CSV/Excel export utilities

/types
└── index.ts         # TypeScript type definitions
```

### Environment Variables

No environment variables are required. API keys are managed client-side.

## Limitations

- Maximum file size: 10MB per PDF
- OCR processing may be slower for large scanned PDFs
- AI extraction accuracy depends on the bank statement format
- Some complex table layouts may require manual adjustment

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.