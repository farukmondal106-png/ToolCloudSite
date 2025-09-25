import { type User, type InsertUser, type Tool, type UserSession } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Tool operations
  getAllTools(): Promise<Tool[]>;
  getToolsByCategory(category: string): Promise<Tool[]>;
  getToolById(id: string): Promise<Tool | undefined>;
  searchTools(query: string): Promise<Tool[]>;
  
  // Session operations
  createSession(userId: string): Promise<UserSession>;
  getSession(sessionToken: string): Promise<UserSession | undefined>;
  deleteSession(sessionToken: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tools: Map<string, Tool>;
  private sessions: Map<string, UserSession>;

  constructor() {
    this.users = new Map();
    this.tools = new Map();
    this.sessions = new Map();
    this.initializeTools();
  }

  private initializeTools() {
    const toolsData = [
      // PDF Tools (Red)
      { name: "PDF Converter", category: "pdf", emoji: "📄", description: "Convert files to PDF format", isPremium: false },
      { name: "PDF Merger", category: "pdf", emoji: "🔗", description: "Merge multiple PDFs", isPremium: false },
      { name: "PDF Splitter", category: "pdf", emoji: "✂️", description: "Split PDF into pages", isPremium: false },
      { name: "PDF Compressor", category: "pdf", emoji: "🗜️", description: "Reduce PDF file size", isPremium: false },
      { name: "PDF Editor", category: "pdf", emoji: "✏️", description: "Edit PDF documents", isPremium: true },
      { name: "PDF Protector", category: "pdf", emoji: "🔒", description: "Password protect PDFs", isPremium: false },
      { name: "PDF Reader", category: "pdf", emoji: "📖", description: "Read PDF files online", isPremium: false },
      { name: "PDF Annotator", category: "pdf", emoji: "📝", description: "Add annotations to PDFs", isPremium: true },
      { name: "PDF Form Filler", category: "pdf", emoji: "📋", description: "Fill PDF forms", isPremium: false },
      { name: "PDF Watermark", category: "pdf", emoji: "💧", description: "Add watermarks to PDFs", isPremium: false },
      { name: "PDF OCR", category: "pdf", emoji: "👁️", description: "Extract text from PDFs", isPremium: true },
      { name: "PDF Translator", category: "pdf", emoji: "🌐", description: "Translate PDF content", isPremium: true },
      { name: "PDF Optimizer", category: "pdf", emoji: "⚡", description: "Optimize PDF performance", isPremium: false },
      { name: "PDF Validator", category: "pdf", emoji: "✅", description: "Validate PDF structure", isPremium: false },
      { name: "PDF Metadata Editor", category: "pdf", emoji: "🏷️", description: "Edit PDF metadata", isPremium: false },
      { name: "PDF Page Rotator", category: "pdf", emoji: "🔄", description: "Rotate PDF pages", isPremium: false },
      { name: "PDF Page Extractor", category: "pdf", emoji: "📄", description: "Extract specific pages", isPremium: false },
      { name: "PDF Background Remover", category: "pdf", emoji: "🎨", description: "Remove PDF backgrounds", isPremium: true },
      { name: "PDF Signature Tool", category: "pdf", emoji: "✍️", description: "Add digital signatures", isPremium: true },
      { name: "PDF Comparison Tool", category: "pdf", emoji: "⚖️", description: "Compare PDF documents", isPremium: true },
      { name: "PDF Repair Tool", category: "pdf", emoji: "🔧", description: "Repair corrupted PDFs", isPremium: true },
      { name: "PDF to Word", category: "pdf", emoji: "📝", description: "Convert PDF to Word", isPremium: false },
      { name: "PDF to Excel", category: "pdf", emoji: "📊", description: "Convert PDF to Excel", isPremium: false },
      { name: "PDF to PowerPoint", category: "pdf", emoji: "📈", description: "Convert PDF to PowerPoint", isPremium: false },

      // Image Tools (Green)
      { name: "Image Converter", category: "image", emoji: "🖼️", description: "Convert image formats", isPremium: false },
      { name: "Image Compressor", category: "image", emoji: "📷", description: "Compress images", isPremium: false },
      { name: "Image Resizer", category: "image", emoji: "📐", description: "Resize images", isPremium: false },
      { name: "Background Remover", category: "image", emoji: "🎨", description: "Remove image background", isPremium: false },
      { name: "Image Cropper", category: "image", emoji: "✂️", description: "Crop images precisely", isPremium: false },
      { name: "Image Upscaler", category: "image", emoji: "⬆️", description: "Upscale image quality", isPremium: true },
      { name: "Image Filter", category: "image", emoji: "🎭", description: "Apply filters to images", isPremium: false },
      { name: "Image Watermark", category: "image", emoji: "💧", description: "Add watermarks to images", isPremium: false },
      { name: "Image Rotate", category: "image", emoji: "🔄", description: "Rotate images", isPremium: false },
      { name: "Image Flip", category: "image", emoji: "🔀", description: "Flip images horizontally/vertically", isPremium: false },
      { name: "Image Blur", category: "image", emoji: "🌫️", description: "Add blur effects", isPremium: false },
      { name: "Image Sharpen", category: "image", emoji: "🔪", description: "Sharpen image details", isPremium: false },
      { name: "Image Color Adjuster", category: "image", emoji: "🌈", description: "Adjust image colors", isPremium: false },
      { name: "Image Brightness", category: "image", emoji: "☀️", description: "Adjust image brightness", isPremium: false },
      { name: "Image Contrast", category: "image", emoji: "🔳", description: "Adjust image contrast", isPremium: false },
      { name: "Image Saturation", category: "image", emoji: "🎨", description: "Adjust color saturation", isPremium: false },
      { name: "Image Noise Reducer", category: "image", emoji: "🔇", description: "Reduce image noise", isPremium: true },
      { name: "Image Vintage Filter", category: "image", emoji: "📷", description: "Apply vintage effects", isPremium: false },
      { name: "Image Black & White", category: "image", emoji: "⚫", description: "Convert to black and white", isPremium: false },
      { name: "Image Sepia", category: "image", emoji: "🟤", description: "Apply sepia tone", isPremium: false },
      { name: "Image Red Eye Remover", category: "image", emoji: "👁️", description: "Remove red eye effect", isPremium: false },
      { name: "Image Face Detector", category: "image", emoji: "😊", description: "Detect faces in images", isPremium: true },
      { name: "Image Text Extractor", category: "image", emoji: "📝", description: "Extract text from images", isPremium: true },
      { name: "Image Metadata Editor", category: "image", emoji: "🏷️", description: "Edit image metadata", isPremium: false },
      { name: "Image Format Info", category: "image", emoji: "ℹ️", description: "Get image format details", isPremium: false },
      { name: "Image Color Picker", category: "image", emoji: "🎯", description: "Pick colors from images", isPremium: false },
      { name: "Image Histogram", category: "image", emoji: "📊", description: "Analyze image histogram", isPremium: false },
      { name: "Image Border", category: "image", emoji: "🖼️", description: "Add borders to images", isPremium: false },
      { name: "Image Shadow", category: "image", emoji: "🌑", description: "Add shadow effects", isPremium: false },
      { name: "Image Collage Maker", category: "image", emoji: "🖼️", description: "Create image collages", isPremium: true },
      { name: "Image Batch Processor", category: "image", emoji: "⚙️", description: "Process multiple images", isPremium: true },
      { name: "Image AI Enhancer", category: "image", emoji: "🤖", description: "AI-powered image enhancement", isPremium: true },

      // Video Tools (Blue)
      { name: "Video Converter", category: "video", emoji: "🎬", description: "Convert video formats", isPremium: false },
      { name: "Video Compressor", category: "video", emoji: "📹", description: "Compress video files", isPremium: false },
      { name: "Video Trimmer", category: "video", emoji: "✂️", description: "Trim video clips", isPremium: false },
      { name: "Video Merger", category: "video", emoji: "🔗", description: "Merge video files", isPremium: false },
      { name: "Video Splitter", category: "video", emoji: "✂️", description: "Split videos into parts", isPremium: false },
      { name: "Video Speed Controller", category: "video", emoji: "⚡", description: "Change video playback speed", isPremium: false },
      { name: "Video Reverse", category: "video", emoji: "⏪", description: "Reverse video playback", isPremium: false },
      { name: "Video Rotate", category: "video", emoji: "🔄", description: "Rotate video orientation", isPremium: false },
      { name: "Video Watermark", category: "video", emoji: "💧", description: "Add watermarks to videos", isPremium: false },
      { name: "Video Subtitle Adder", category: "video", emoji: "📝", description: "Add subtitles to videos", isPremium: true },
      { name: "Video Frame Extractor", category: "video", emoji: "🖼️", description: "Extract frames from video", isPremium: false },
      { name: "Video Thumbnail Maker", category: "video", emoji: "🖼️", description: "Create video thumbnails", isPremium: false },
      { name: "Video Audio Extractor", category: "video", emoji: "🎵", description: "Extract audio from video", isPremium: false },
      { name: "Video Stabilizer", category: "video", emoji: "📐", description: "Stabilize shaky videos", isPremium: true },
      { name: "Video Quality Enhancer", category: "video", emoji: "⬆️", description: "Enhance video quality", isPremium: true },
      { name: "Video Color Corrector", category: "video", emoji: "🌈", description: "Correct video colors", isPremium: true },
      { name: "Video Noise Reducer", category: "video", emoji: "🔇", description: "Reduce video noise", isPremium: true },
      { name: "Video Loop Creator", category: "video", emoji: "🔄", description: "Create looping videos", isPremium: false },

      // Audio Tools (Purple)
      { name: "Audio Converter", category: "audio", emoji: "🎵", description: "Convert audio formats", isPremium: false },
      { name: "Audio Compressor", category: "audio", emoji: "🎧", description: "Compress audio files", isPremium: false },
      { name: "Audio Trimmer", category: "audio", emoji: "✂️", description: "Trim audio clips", isPremium: false },
      { name: "Audio Merger", category: "audio", emoji: "🔗", description: "Merge audio files", isPremium: false },
      { name: "Audio Splitter", category: "audio", emoji: "✂️", description: "Split audio tracks", isPremium: false },
      { name: "Audio Volume Adjuster", category: "audio", emoji: "🔊", description: "Adjust audio volume", isPremium: false },
      { name: "Audio Speed Controller", category: "audio", emoji: "⚡", description: "Change audio speed", isPremium: false },
      { name: "Audio Reverse", category: "audio", emoji: "⏪", description: "Reverse audio playback", isPremium: false },
      { name: "Audio Fade", category: "audio", emoji: "🌅", description: "Add fade in/out effects", isPremium: false },
      { name: "Audio Equalizer", category: "audio", emoji: "🎛️", description: "Adjust audio frequencies", isPremium: true },
      { name: "Audio Noise Reducer", category: "audio", emoji: "🔇", description: "Remove background noise", isPremium: true },
      { name: "Audio Echo", category: "audio", emoji: "🗣️", description: "Add echo effects", isPremium: false },
      { name: "Audio Reverb", category: "audio", emoji: "🎵", description: "Add reverb effects", isPremium: false },
      { name: "Audio Pitch Shifter", category: "audio", emoji: "🎼", description: "Change audio pitch", isPremium: false },
      { name: "Audio Normalizer", category: "audio", emoji: "📊", description: "Normalize audio levels", isPremium: false },

      // YouTube Tools (Orange)
      { name: "YouTube Downloader", category: "youtube", emoji: "📥", description: "Download YouTube videos", isPremium: false },
      { name: "YouTube Thumbnail Downloader", category: "youtube", emoji: "🖼️", description: "Download video thumbnails", isPremium: false },
      { name: "YouTube Audio Extractor", category: "youtube", emoji: "🎵", description: "Extract audio from YouTube", isPremium: false },
      { name: "YouTube Video Info", category: "youtube", emoji: "ℹ️", description: "Get video information", isPremium: false },
      { name: "YouTube Subtitle Downloader", category: "youtube", emoji: "📝", description: "Download video subtitles", isPremium: false },
      { name: "YouTube Playlist Downloader", category: "youtube", emoji: "📋", description: "Download entire playlists", isPremium: true },
      { name: "YouTube Channel Analyzer", category: "youtube", emoji: "📊", description: "Analyze channel statistics", isPremium: true },
      { name: "YouTube Tag Extractor", category: "youtube", emoji: "🏷️", description: "Extract video tags", isPremium: false },
      { name: "YouTube Comment Extractor", category: "youtube", emoji: "💬", description: "Extract video comments", isPremium: true },
      { name: "YouTube Trend Analyzer", category: "youtube", emoji: "📈", description: "Analyze trending videos", isPremium: true },

      // Document Tools (Cyan)
      { name: "Word Counter", category: "document", emoji: "📝", description: "Count words and characters", isPremium: false },
      { name: "Document Converter", category: "document", emoji: "📄", description: "Convert document formats", isPremium: false },
      { name: "Text Formatter", category: "document", emoji: "📄", description: "Format text documents", isPremium: false },
      { name: "Document Merger", category: "document", emoji: "🔗", description: "Merge documents", isPremium: false },
      { name: "Document Splitter", category: "document", emoji: "✂️", description: "Split documents", isPremium: false },
      { name: "Document Compressor", category: "document", emoji: "🗜️", description: "Compress documents", isPremium: false },
      { name: "Document Editor", category: "document", emoji: "✏️", description: "Edit documents online", isPremium: true },
      { name: "Document Translator", category: "document", emoji: "🌐", description: "Translate documents", isPremium: true },
      { name: "Document OCR", category: "document", emoji: "👁️", description: "Extract text from documents", isPremium: true },
      { name: "Document Signature", category: "document", emoji: "✍️", description: "Add digital signatures", isPremium: true },

      // Web Tools (Yellow)
      { name: "URL Shortener", category: "web", emoji: "🔗", description: "Shorten long URLs", isPremium: false },
      { name: "QR Code Generator", category: "web", emoji: "📱", description: "Generate QR codes", isPremium: false },
      { name: "Website Screenshot", category: "web", emoji: "📸", description: "Take website screenshots", isPremium: false },
      { name: "HTML Validator", category: "web", emoji: "✅", description: "Validate HTML code", isPremium: false },
      { name: "CSS Validator", category: "web", emoji: "🎨", description: "Validate CSS code", isPremium: false },
      { name: "JavaScript Minifier", category: "web", emoji: "📦", description: "Minify JavaScript code", isPremium: false },
      { name: "CSS Minifier", category: "web", emoji: "📦", description: "Minify CSS code", isPremium: false },
      { name: "HTML Minifier", category: "web", emoji: "📦", description: "Minify HTML code", isPremium: false },
      { name: "JSON Formatter", category: "web", emoji: "📄", description: "Format JSON data", isPremium: false },
      { name: "XML Formatter", category: "web", emoji: "📄", description: "Format XML data", isPremium: false },
      { name: "Base64 Encoder", category: "web", emoji: "🔓", description: "Encode/decode Base64", isPremium: false },
      { name: "URL Encoder", category: "web", emoji: "🔗", description: "Encode/decode URLs", isPremium: false },
      { name: "HTML Encoder", category: "web", emoji: "📄", description: "Encode/decode HTML", isPremium: false },
      { name: "Color Picker", category: "web", emoji: "🎨", description: "Pick and convert colors", isPremium: false },
      { name: "Gradient Generator", category: "web", emoji: "🌈", description: "Generate CSS gradients", isPremium: false },
      { name: "Box Shadow Generator", category: "web", emoji: "🌑", description: "Generate CSS box shadows", isPremium: false },
      { name: "Border Radius Generator", category: "web", emoji: "🔲", description: "Generate CSS border radius", isPremium: false },
      { name: "Flexbox Generator", category: "web", emoji: "📐", description: "Generate Flexbox CSS", isPremium: false },
      { name: "Grid Generator", category: "web", emoji: "🎯", description: "Generate CSS Grid", isPremium: false },
      { name: "Font Previewer", category: "web", emoji: "🔤", description: "Preview web fonts", isPremium: false },
      { name: "Lorem Ipsum Generator", category: "web", emoji: "📝", description: "Generate placeholder text", isPremium: false },
      { name: "Random Password Generator", category: "web", emoji: "🔐", description: "Generate secure passwords", isPremium: false },
      { name: "Domain Name Generator", category: "web", emoji: "🌐", description: "Generate domain names", isPremium: false },
      { name: "Meta Tag Generator", category: "web", emoji: "🏷️", description: "Generate HTML meta tags", isPremium: false },
      { name: "Sitemap Generator", category: "web", emoji: "🗺️", description: "Generate XML sitemaps", isPremium: true },
      { name: "Robot.txt Generator", category: "web", emoji: "🤖", description: "Generate robots.txt files", isPremium: false },
      { name: "Favicon Generator", category: "web", emoji: "🎨", description: "Generate website favicons", isPremium: false },
      { name: "Open Graph Generator", category: "web", emoji: "📱", description: "Generate Open Graph tags", isPremium: false },
      { name: "Twitter Card Generator", category: "web", emoji: "🐦", description: "Generate Twitter Card tags", isPremium: false },
      { name: "Schema.org Generator", category: "web", emoji: "🏗️", description: "Generate structured data", isPremium: false },
      { name: "htaccess Generator", category: "web", emoji: "⚙️", description: "Generate .htaccess files", isPremium: false },
      { name: "HTTP Status Checker", category: "web", emoji: "🔍", description: "Check HTTP status codes", isPremium: false },
      { name: "SSL Checker", category: "web", emoji: "🔒", description: "Check SSL certificates", isPremium: false },
      { name: "DNS Lookup", category: "web", emoji: "🔍", description: "Perform DNS lookups", isPremium: false },
      { name: "WHOIS Lookup", category: "web", emoji: "🔍", description: "Perform WHOIS lookups", isPremium: false },

      // Text Tools (Light Red)
      { name: "Text Case Converter", category: "text", emoji: "🔤", description: "Convert text case", isPremium: false },
      { name: "Text Replace", category: "text", emoji: "🔄", description: "Find and replace text", isPremium: false },
      { name: "Text Reverse", category: "text", emoji: "⏪", description: "Reverse text order", isPremium: false },
      { name: "Text Sort", category: "text", emoji: "📊", description: "Sort text lines", isPremium: false },
      { name: "Text Compare", category: "text", emoji: "⚖️", description: "Compare two texts", isPremium: false },
      { name: "Text Merger", category: "text", emoji: "🔗", description: "Merge text files", isPremium: false },
      { name: "Text Splitter", category: "text", emoji: "✂️", description: "Split text into parts", isPremium: false },
      { name: "Text Cleaner", category: "text", emoji: "🧹", description: "Clean and format text", isPremium: false },
      { name: "Text Translator", category: "text", emoji: "🌐", description: "Translate text", isPremium: true },
      { name: "Text Summarizer", category: "text", emoji: "📋", description: "Summarize long text", isPremium: true },
      { name: "Text Speech", category: "text", emoji: "🗣️", description: "Convert text to speech", isPremium: true },
      { name: "Text Readability", category: "text", emoji: "📖", description: "Analyze text readability", isPremium: false },
      { name: "Text Sentiment", category: "text", emoji: "😊", description: "Analyze text sentiment", isPremium: true },
      { name: "Text Keywords", category: "text", emoji: "🔑", description: "Extract keywords from text", isPremium: true },
      { name: "Text Plagiarism", category: "text", emoji: "🔍", description: "Check for plagiarism", isPremium: true },
      { name: "Text Grammar", category: "text", emoji: "✏️", description: "Check grammar and spelling", isPremium: true },
      { name: "Text Encryption", category: "text", emoji: "🔐", description: "Encrypt and decrypt text", isPremium: false },
      { name: "Text Hash", category: "text", emoji: "🔒", description: "Generate text hashes", isPremium: false },
      { name: "Text Regex", category: "text", emoji: "🔍", description: "Test regular expressions", isPremium: false },

      // Data Tools (Light Green)
      { name: "CSV Converter", category: "data", emoji: "📊", description: "Convert CSV files", isPremium: false },
      { name: "JSON Converter", category: "data", emoji: "📄", description: "Convert JSON data", isPremium: false },
      { name: "XML Converter", category: "data", emoji: "📄", description: "Convert XML data", isPremium: false },
      { name: "Excel Converter", category: "data", emoji: "📊", description: "Convert Excel files", isPremium: false },
      { name: "Database Converter", category: "data", emoji: "🗄️", description: "Convert database formats", isPremium: true },
      { name: "Data Validator", category: "data", emoji: "✅", description: "Validate data formats", isPremium: false },
      { name: "Data Cleaner", category: "data", emoji: "🧹", description: "Clean and format data", isPremium: false },
      { name: "Data Merger", category: "data", emoji: "🔗", description: "Merge data files", isPremium: false },
      { name: "Data Splitter", category: "data", emoji: "✂️", description: "Split data files", isPremium: false },
      { name: "Data Analyzer", category: "data", emoji: "📈", description: "Analyze data patterns", isPremium: true },
      { name: "Data Visualizer", category: "data", emoji: "📊", description: "Create data visualizations", isPremium: true },
      { name: "Data Generator", category: "data", emoji: "⚙️", description: "Generate test data", isPremium: false },
      { name: "Data Compressor", category: "data", emoji: "🗜️", description: "Compress data files", isPremium: false },
      { name: "Data Encryptor", category: "data", emoji: "🔐", description: "Encrypt data files", isPremium: true },

      // Security Tools (Indigo)
      { name: "Password Strength Checker", category: "security", emoji: "🔐", description: "Check password strength", isPremium: false },
      { name: "Hash Generator", category: "security", emoji: "🔒", description: "Generate hash values", isPremium: false },
      { name: "Encryption Tool", category: "security", emoji: "🛡️", description: "Encrypt text data", isPremium: false },
      { name: "Digital Signature", category: "security", emoji: "✍️", description: "Create digital signatures", isPremium: true },
      { name: "Certificate Generator", category: "security", emoji: "📜", description: "Generate SSL certificates", isPremium: true },
      { name: "Vulnerability Scanner", category: "security", emoji: "🔍", description: "Scan for vulnerabilities", isPremium: true },
      { name: "Port Scanner", category: "security", emoji: "🔍", description: "Scan network ports", isPremium: true },
      { name: "IP Geolocator", category: "security", emoji: "🌍", description: "Locate IP addresses", isPremium: false },
      { name: "VPN Checker", category: "security", emoji: "🛡️", description: "Check VPN connections", isPremium: false },
      { name: "Proxy Checker", category: "security", emoji: "🔗", description: "Test proxy servers", isPremium: false },

      // AI/Writing Tools (Magenta)
      { name: "AI Content Generator", category: "ai", emoji: "🤖", description: "Generate AI content", isPremium: true },
      { name: "AI Paraphraser", category: "ai", emoji: "🔄", description: "Paraphrase text with AI", isPremium: true },
      { name: "AI Grammar Checker", category: "ai", emoji: "✏️", description: "Check grammar with AI", isPremium: true },
      { name: "AI Translator", category: "ai", emoji: "🌐", description: "Translate with AI", isPremium: true },
      { name: "AI Summarizer", category: "ai", emoji: "📋", description: "Summarize text with AI", isPremium: true },
      { name: "AI SEO Optimizer", category: "ai", emoji: "🎯", description: "Optimize content for SEO", isPremium: true },
      { name: "AI Title Generator", category: "ai", emoji: "💡", description: "Generate article titles", isPremium: true },
      { name: "AI Meta Description", category: "ai", emoji: "📝", description: "Generate meta descriptions", isPremium: true },
      { name: "AI Keyword Research", category: "ai", emoji: "🔑", description: "Research keywords with AI", isPremium: true },
      { name: "AI Blog Writer", category: "ai", emoji: "📝", description: "Write blog posts with AI", isPremium: true },
      { name: "AI Email Writer", category: "ai", emoji: "📧", description: "Write emails with AI", isPremium: true },
      { name: "AI Social Media", category: "ai", emoji: "📱", description: "Generate social media posts", isPremium: true },
      { name: "AI Product Description", category: "ai", emoji: "🛍️", description: "Write product descriptions", isPremium: true },
      { name: "AI Code Generator", category: "ai", emoji: "💻", description: "Generate code with AI", isPremium: true },
      { name: "AI Image Generator", category: "ai", emoji: "🎨", description: "Generate images with AI", isPremium: true },
      { name: "AI Chatbot", category: "ai", emoji: "💬", description: "Chat with AI assistant", isPremium: true },
      { name: "AI Voice Generator", category: "ai", emoji: "🗣️", description: "Generate AI voices", isPremium: true },
      { name: "AI Music Generator", category: "ai", emoji: "🎵", description: "Generate music with AI", isPremium: true },
      { name: "AI Video Generator", category: "ai", emoji: "🎬", description: "Generate videos with AI", isPremium: true },
      { name: "AI Logo Generator", category: "ai", emoji: "🎨", description: "Generate logos with AI", isPremium: true },
      { name: "AI Story Writer", category: "ai", emoji: "📚", description: "Write stories with AI", isPremium: true },
      { name: "AI Poem Generator", category: "ai", emoji: "📝", description: "Generate poems with AI", isPremium: true },
      { name: "AI Recipe Generator", category: "ai", emoji: "🍳", description: "Generate recipes with AI", isPremium: true },
      { name: "AI Name Generator", category: "ai", emoji: "🏷️", description: "Generate names with AI", isPremium: true },
      { name: "AI Caption Generator", category: "ai", emoji: "📸", description: "Generate image captions", isPremium: true },
      { name: "AI Hashtag Generator", category: "ai", emoji: "#️⃣", description: "Generate hashtags with AI", isPremium: true },
      { name: "AI Resume Builder", category: "ai", emoji: "📄", description: "Build resumes with AI", isPremium: true },
      { name: "AI Cover Letter", category: "ai", emoji: "📝", description: "Write cover letters with AI", isPremium: true },

      // Design Tools (Amber)
      { name: "Color Palette Generator", category: "design", emoji: "🌈", description: "Generate color palettes", isPremium: false },
      { name: "Logo Creator", category: "design", emoji: "🎨", description: "Create professional logos", isPremium: true },
      { name: "Icon Generator", category: "design", emoji: "🔷", description: "Generate custom icons", isPremium: false },
      { name: "Banner Maker", category: "design", emoji: "🖼️", description: "Create banners and headers", isPremium: true },
      { name: "Business Card Designer", category: "design", emoji: "💳", description: "Design business cards", isPremium: true },
      { name: "Poster Maker", category: "design", emoji: "📄", description: "Create posters and flyers", isPremium: true },
      { name: "Mockup Generator", category: "design", emoji: "📱", description: "Generate device mockups", isPremium: true },
      { name: "Font Pairer", category: "design", emoji: "🔤", description: "Find perfect font pairs", isPremium: false },
      { name: "Typography Tester", category: "design", emoji: "📝", description: "Test typography styles", isPremium: false },
      { name: "Brand Kit Generator", category: "design", emoji: "🎨", description: "Generate brand kits", isPremium: true },
      { name: "Pattern Generator", category: "design", emoji: "🔲", description: "Generate design patterns", isPremium: false },
      { name: "Background Generator", category: "design", emoji: "🌅", description: "Generate backgrounds", isPremium: false },
      { name: "Social Media Kit", category: "design", emoji: "📱", description: "Create social media graphics", isPremium: true },
      { name: "Infographic Maker", category: "design", emoji: "📊", description: "Create infographics", isPremium: true },
      { name: "Chart Designer", category: "design", emoji: "📈", description: "Design custom charts", isPremium: true },
      { name: "UI Kit Generator", category: "design", emoji: "🎨", description: "Generate UI components", isPremium: true },
      { name: "Wireframe Tool", category: "design", emoji: "📐", description: "Create wireframes", isPremium: true },
      { name: "Mood Board Creator", category: "design", emoji: "🎭", description: "Create mood boards", isPremium: true },
      { name: "Photo Collage Maker", category: "design", emoji: "🖼️", description: "Create photo collages", isPremium: false },
      { name: "Meme Generator", category: "design", emoji: "😂", description: "Generate memes", isPremium: false },
      { name: "GIF Maker", category: "design", emoji: "🎬", description: "Create animated GIFs", isPremium: false },
      { name: "Animation Tool", category: "design", emoji: "🎬", description: "Create simple animations", isPremium: true },

      // File Tools (Sky Blue)
      { name: "File Format Converter", category: "file", emoji: "📁", description: "Convert file formats", isPremium: false },
      { name: "File Size Reducer", category: "file", emoji: "🗜️", description: "Reduce file sizes", isPremium: false },
      { name: "File Merger", category: "file", emoji: "🔗", description: "Merge multiple files", isPremium: false },
      { name: "File Splitter", category: "file", emoji: "✂️", description: "Split large files", isPremium: false },
      { name: "File Organizer", category: "file", emoji: "📂", description: "Organize files by type", isPremium: false },
      { name: "File Renamer", category: "file", emoji: "📝", description: "Batch rename files", isPremium: false },
      { name: "File Metadata Editor", category: "file", emoji: "🏷️", description: "Edit file metadata", isPremium: false },
      { name: "File Hash Calculator", category: "file", emoji: "🔒", description: "Calculate file hashes", isPremium: false },
      { name: "File Duplicate Finder", category: "file", emoji: "🔍", description: "Find duplicate files", isPremium: true },
      { name: "File Recovery Tool", category: "file", emoji: "🔧", description: "Recover deleted files", isPremium: true },
      { name: "File Encryptor", category: "file", emoji: "🔐", description: "Encrypt files securely", isPremium: true },
      { name: "File Shredder", category: "file", emoji: "🗑️", description: "Securely delete files", isPremium: true },
      { name: "File Backup Tool", category: "file", emoji: "💾", description: "Backup important files", isPremium: true },
      { name: "File Sync Tool", category: "file", emoji: "🔄", description: "Synchronize files", isPremium: true },

      // Utilities (Lime)
      { name: "Unit Converter", category: "utilities", emoji: "🔄", description: "Convert units of measurement", isPremium: false },
      { name: "Currency Converter", category: "utilities", emoji: "💱", description: "Convert currencies", isPremium: false },
      { name: "Time Zone Converter", category: "utilities", emoji: "🌍", description: "Convert time zones", isPremium: false },
      { name: "Percentage Calculator", category: "utilities", emoji: "📊", description: "Calculate percentages", isPremium: false },
      { name: "Tip Calculator", category: "utilities", emoji: "💰", description: "Calculate tips", isPremium: false },
      { name: "BMI Calculator", category: "utilities", emoji: "⚖️", description: "Calculate BMI", isPremium: false },
      { name: "Age Calculator", category: "utilities", emoji: "🎂", description: "Calculate age", isPremium: false },
      { name: "Date Calculator", category: "utilities", emoji: "📅", description: "Calculate date differences", isPremium: false },
      { name: "Loan Calculator", category: "utilities", emoji: "🏦", description: "Calculate loan payments", isPremium: false },
      { name: "Mortgage Calculator", category: "utilities", emoji: "🏠", description: "Calculate mortgage payments", isPremium: false },
      { name: "Compound Interest", category: "utilities", emoji: "📈", description: "Calculate compound interest", isPremium: false },
      { name: "Retirement Calculator", category: "utilities", emoji: "👴", description: "Plan for retirement", isPremium: false },
      { name: "Tax Calculator", category: "utilities", emoji: "💼", description: "Calculate taxes", isPremium: false },
      { name: "Fuel Cost Calculator", category: "utilities", emoji: "⛽", description: "Calculate fuel costs", isPremium: false },
      { name: "Electricity Bill", category: "utilities", emoji: "⚡", description: "Calculate electricity costs", isPremium: false },
      { name: "Internet Speed Test", category: "utilities", emoji: "🌐", description: "Test internet speed", isPremium: false },
      { name: "Ping Test", category: "utilities", emoji: "📶", description: "Test network latency", isPremium: false },
      { name: "System Info", category: "utilities", emoji: "💻", description: "Get system information", isPremium: false },
      { name: "Battery Monitor", category: "utilities", emoji: "🔋", description: "Monitor battery status", isPremium: false },
      { name: "Memory Cleaner", category: "utilities", emoji: "🧹", description: "Clean system memory", isPremium: false },

      // Date/Time Tools (Pink)
      { name: "World Clock", category: "datetime", emoji: "🌍", description: "View world time zones", isPremium: false },
      { name: "Stopwatch", category: "datetime", emoji: "⏱️", description: "Digital stopwatch", isPremium: false },
      { name: "Timer", category: "datetime", emoji: "⏰", description: "Countdown timer", isPremium: false },
      { name: "Date Formatter", category: "datetime", emoji: "📅", description: "Format dates", isPremium: false },
      { name: "Unix Timestamp", category: "datetime", emoji: "🕐", description: "Convert Unix timestamps", isPremium: false },
      { name: "Calendar Generator", category: "datetime", emoji: "📅", description: "Generate calendars", isPremium: false },
      { name: "Business Days", category: "datetime", emoji: "💼", description: "Calculate business days", isPremium: false },
      { name: "Holiday Calendar", category: "datetime", emoji: "🎉", description: "View holiday calendars", isPremium: false },
      { name: "Meeting Scheduler", category: "datetime", emoji: "📅", description: "Schedule meetings", isPremium: true },
      { name: "Event Countdown", category: "datetime", emoji: "🎯", description: "Countdown to events", isPremium: false },

      // Mobile Tools (Teal)
      { name: "APK Analyzer", category: "mobile", emoji: "📱", description: "Analyze Android APK files", isPremium: true },
      { name: "Mobile Screenshot", category: "mobile", emoji: "📸", description: "Take mobile screenshots", isPremium: false },
      { name: "QR Code Scanner", category: "mobile", emoji: "📱", description: "Scan QR codes", isPremium: false },
      { name: "Mobile Simulator", category: "mobile", emoji: "📱", description: "Simulate mobile devices", isPremium: true },
      { name: "App Icon Generator", category: "mobile", emoji: "🎨", description: "Generate app icons", isPremium: false },
      { name: "Push Notification", category: "mobile", emoji: "🔔", description: "Test push notifications", isPremium: true },
      { name: "Mobile Performance", category: "mobile", emoji: "⚡", description: "Test mobile performance", isPremium: true },
      { name: "Device Detection", category: "mobile", emoji: "📱", description: "Detect mobile devices", isPremium: false },

      // Cloud Tools (Violet)
      { name: "Cloud Storage", category: "cloud", emoji: "☁️", description: "Manage cloud storage", isPremium: true },
      { name: "File Sync", category: "cloud", emoji: "🔄", description: "Sync files to cloud", isPremium: true },
      { name: "Cloud Backup", category: "cloud", emoji: "💾", description: "Backup to cloud", isPremium: true },
      { name: "Cloud Converter", category: "cloud", emoji: "🔄", description: "Convert files in cloud", isPremium: true },
      { name: "Cloud Compressor", category: "cloud", emoji: "🗜️", description: "Compress files in cloud", isPremium: true },
      { name: "Cloud Sharing", category: "cloud", emoji: "🔗", description: "Share files via cloud", isPremium: true },
      { name: "Cloud Migration", category: "cloud", emoji: "📦", description: "Migrate cloud data", isPremium: true },
      { name: "Cloud Analytics", category: "cloud", emoji: "📊", description: "Analyze cloud usage", isPremium: true },

      // Developer Tools (Peach)
      { name: "Code Formatter", category: "developer", emoji: "💻", description: "Format source code", isPremium: false },
      { name: "Code Minifier", category: "developer", emoji: "📦", description: "Minify source code", isPremium: false },
      { name: "API Tester", category: "developer", emoji: "🔧", description: "Test REST APIs", isPremium: false },
      { name: "JSON Viewer", category: "developer", emoji: "📄", description: "View and format JSON", isPremium: false },
      { name: "Regular Expression", category: "developer", emoji: "🔍", description: "Test regex patterns", isPremium: false },
      { name: "Git Helper", category: "developer", emoji: "🔀", description: "Git command helper", isPremium: false },
      { name: "SQL Formatter", category: "developer", emoji: "🗄️", description: "Format SQL queries", isPremium: false },
      { name: "Database Designer", category: "developer", emoji: "🗄️", description: "Design databases", isPremium: true },
      { name: "Code Converter", category: "developer", emoji: "🔄", description: "Convert code languages", isPremium: true },
      { name: "Documentation Generator", category: "developer", emoji: "📚", description: "Generate documentation", isPremium: true },
      { name: "Package Manager", category: "developer", emoji: "📦", description: "Manage packages", isPremium: true },
      { name: "Version Control", category: "developer", emoji: "🔀", description: "Version control tools", isPremium: true },
      { name: "Performance Monitor", category: "developer", emoji: "📊", description: "Monitor performance", isPremium: true },
      { name: "Error Tracker", category: "developer", emoji: "🐛", description: "Track errors", isPremium: true },
      { name: "Code Review", category: "developer", emoji: "👀", description: "Review code quality", isPremium: true },
      { name: "Deployment Tool", category: "developer", emoji: "🚀", description: "Deploy applications", isPremium: true },

      // Social Media Tools (Light Blue)
      { name: "Instagram Downloader", category: "social", emoji: "📷", description: "Download Instagram content", isPremium: false },
      { name: "Facebook Downloader", category: "social", emoji: "📘", description: "Download Facebook content", isPremium: false },
      { name: "Twitter Downloader", category: "social", emoji: "🐦", description: "Download Twitter content", isPremium: false },
      { name: "TikTok Downloader", category: "social", emoji: "🎵", description: "Download TikTok videos", isPremium: false },
      { name: "Social Media Scheduler", category: "social", emoji: "📅", description: "Schedule social posts", isPremium: true },
      { name: "Hashtag Generator", category: "social", emoji: "#️⃣", description: "Generate hashtags", isPremium: false },
      { name: "Social Analytics", category: "social", emoji: "📊", description: "Analyze social media", isPremium: true },
      { name: "Profile Picture Maker", category: "social", emoji: "👤", description: "Create profile pictures", isPremium: false },
      { name: "Story Maker", category: "social", emoji: "📱", description: "Create social stories", isPremium: true },
      { name: "Post Designer", category: "social", emoji: "🎨", description: "Design social posts", isPremium: true },

      // Education Tools (Mint)
      { name: "Quiz Creator", category: "education", emoji: "❓", description: "Create interactive quizzes", isPremium: true },
      { name: "Flashcard Maker", category: "education", emoji: "📚", description: "Create study flashcards", isPremium: false },
      { name: "Grade Calculator", category: "education", emoji: "📊", description: "Calculate grades", isPremium: false },
      { name: "Citation Generator", category: "education", emoji: "📝", description: "Generate citations", isPremium: false },
      { name: "Bibliography Maker", category: "education", emoji: "📚", description: "Create bibliographies", isPremium: false },
      { name: "Research Helper", category: "education", emoji: "🔍", description: "Help with research", isPremium: true },
      { name: "Study Planner", category: "education", emoji: "📅", description: "Plan study schedules", isPremium: true },
      { name: "Note Taker", category: "education", emoji: "📝", description: "Take and organize notes", isPremium: true },
      { name: "Mind Map Creator", category: "education", emoji: "🧠", description: "Create mind maps", isPremium: true },
      { name: "Progress Tracker", category: "education", emoji: "📈", description: "Track learning progress", isPremium: true },

      // Marketing Tools (Light Orange)
      { name: "SEO Analyzer", category: "marketing", emoji: "🎯", description: "Analyze SEO performance", isPremium: true },
      { name: "Keyword Research", category: "marketing", emoji: "🔑", description: "Research keywords", isPremium: true },
      { name: "Backlink Checker", category: "marketing", emoji: "🔗", description: "Check backlinks", isPremium: true },
      { name: "Email Campaign", category: "marketing", emoji: "📧", description: "Create email campaigns", isPremium: true },
      { name: "Landing Page Builder", category: "marketing", emoji: "🏗️", description: "Build landing pages", isPremium: true },
      { name: "A/B Test Calculator", category: "marketing", emoji: "⚖️", description: "Calculate A/B tests", isPremium: false },
      { name: "Conversion Tracker", category: "marketing", emoji: "📊", description: "Track conversions", isPremium: true },
      { name: "Marketing Analytics", category: "marketing", emoji: "📈", description: "Analyze marketing data", isPremium: true },
      { name: "Campaign Manager", category: "marketing", emoji: "📋", description: "Manage campaigns", isPremium: true },
      { name: "Lead Generator", category: "marketing", emoji: "🎯", description: "Generate leads", isPremium: true },

      // Math Tools (Light Sky)
      { name: "Scientific Calculator", category: "math", emoji: "🧮", description: "Advanced calculations", isPremium: false },
      { name: "Equation Solver", category: "math", emoji: "➗", description: "Solve mathematical equations", isPremium: false },
      { name: "Graph Plotter", category: "math", emoji: "📈", description: "Plot mathematical graphs", isPremium: false },
      { name: "Matrix Calculator", category: "math", emoji: "🔢", description: "Matrix operations", isPremium: false },
      { name: "Statistics Calculator", category: "math", emoji: "📊", description: "Statistical calculations", isPremium: false },
      { name: "Geometry Calculator", category: "math", emoji: "📐", description: "Geometry calculations", isPremium: false },
      { name: "Trigonometry Calculator", category: "math", emoji: "📐", description: "Trigonometric functions", isPremium: false },
      { name: "Calculus Calculator", category: "math", emoji: "∫", description: "Calculus operations", isPremium: true },
      { name: "Number Converter", category: "math", emoji: "🔢", description: "Convert number systems", isPremium: false },
      { name: "Prime Number Checker", category: "math", emoji: "🔢", description: "Check prime numbers", isPremium: false },
    ];

    toolsData.forEach((toolData, index) => {
      const tool: Tool = {
        id: randomUUID(),
        name: toolData.name,
        category: toolData.category,
        emoji: toolData.emoji,
        description: toolData.description,
        isPremium: toolData.isPremium,
        createdAt: new Date(),
      };
      this.tools.set(tool.id, tool);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.firebaseUid === firebaseUid);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      firebaseUid: insertUser.firebaseUid || null,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getAllTools(): Promise<Tool[]> {
    return Array.from(this.tools.values());
  }

  async getToolsByCategory(category: string): Promise<Tool[]> {
    return Array.from(this.tools.values()).filter(tool => tool.category === category);
  }

  async getToolById(id: string): Promise<Tool | undefined> {
    return this.tools.get(id);
  }

  async searchTools(query: string): Promise<Tool[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.tools.values()).filter(tool =>
      tool.name.toLowerCase().includes(lowercaseQuery) ||
      tool.description.toLowerCase().includes(lowercaseQuery) ||
      tool.category.toLowerCase().includes(lowercaseQuery)
    );
  }

  async createSession(userId: string): Promise<UserSession> {
    const session: UserSession = {
      id: randomUUID(),
      userId,
      sessionToken: randomUUID(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      createdAt: new Date(),
    };
    this.sessions.set(session.sessionToken, session);
    return session;
  }

  async getSession(sessionToken: string): Promise<UserSession | undefined> {
    const session = this.sessions.get(sessionToken);
    if (session && session.expiresAt > new Date()) {
      return session;
    }
    if (session) {
      this.sessions.delete(sessionToken);
    }
    return undefined;
  }

  async deleteSession(sessionToken: string): Promise<void> {
    this.sessions.delete(sessionToken);
  }
}

export const storage = new MemStorage();
