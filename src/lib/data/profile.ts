/**
 * Single source of truth for profile metadata, social links, and web tool projects.
 */

export type ProjectCategory = 'tool';

export interface SocialLink {
	id: 'github' | 'linkedin' | 'instagram' | 'email';
	label: string;
	subtitle: string;
	href: string;
	external: boolean;
}

export interface ProjectItem {
	id: string;
	title: string;
	shortTagline: string;
	category: ProjectCategory;
	badge: string;
	description: string;
	highlights: string[];
	tech: string[];
	liveUrl: string;
	repoUrl: string;
	privacyNote: string;
}

export const profile = {
	name: 'Pambudi',
	role: 'Software Engineer · Fullstack Developer',
	tagline:
		'"I Build fast performing applications that even the blink of your eyes can’t keep up."',
	availability: 'Open to collaborate',
	siteUrl: 'https://bagassatriapambudi.github.io/'
};

export const socialLinks: readonly SocialLink[] = [
	{
		id: 'instagram',
		label: 'Instagram',
		subtitle: '@bgst_dlsoon',
		href: 'https://www.instagram.com/bgst_dlsoon/',
		external: true
	},
	{
		id: 'linkedin',
		label: 'LinkedIn',
		subtitle: 'linkedin.com/in/bagas-satria-pambudi',
		href: 'https://www.linkedin.com/in/bagas-satria-pambudi/',
		external: true
	},
	{
		id: 'github',
		label: 'GitHub',
		subtitle: 'github.com/bagassatriapambudi',
		href: 'https://github.com/bagassatriapambudi',
		external: true
	}
];

export const projects: readonly ProjectItem[] = [
	{
		id: 'mini-media-converter',
		title: 'Mini Media Converter',
		shortTagline: 'Trim, compress MP4, convert WebM/GIF, and extract audio via FFmpeg.wasm',
		category: 'tool',
		badge: 'WASM',
		description:
			'Client-side video and audio converter powered by self-hosted FFmpeg.wasm with multi-threaded SharedArrayBuffer support (COOP/COEP) and automatic single-thread fallback.',
		highlights: [
			'5 workflows: Trim/Clip (stream copy or re-encode), Compress MP4, Convert WebM, Video to GIF (palettegen + paletteuse), and Audio Export (MP3/M4A/WAV)',
			'Multi-threaded @ffmpeg/core-mt via cross-origin isolation with automatic fallback to single-thread @ffmpeg/core',
			'Self-hosted copy-on-build WASM assets, collapsible FFmpeg logs, instant termination cancel, and automatic MEMFS cleanup'
		],
		tech: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind CSS', 'FFmpeg.wasm', 'SharedArrayBuffer'],
		liveUrl: 'https://minimediaconverter.netlify.app/',
		repoUrl: 'https://github.com/bagassatriapambudi/Mini-Media-Converter',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
	id: 'zk-file-encryptor',
	title: 'Zero-Knowledge File Encryptor',
	shortTagline: 'Chunked AES-256-GCM file & folder encryptor (.zkenc v1) with integrity verification',
	category: 'tool',
	badge: 'WEB CRYPTO',
	description:
		'Local-only file and nested-folder ZIP encryptor powered by the native Web Crypto API (configurable PBKDF2-SHA256 + chunked AES-256-GCM), Web Workers, and streaming fflate bundling with encrypted notes, integrity-only verification, and local SHA-256 checksums.',
	highlights: [
		'Auto-detects encrypt or decrypt from the first 44-byte ZKENC header via File.slice() with a read-only header inspector (including 4-byte salt prefix) and recursive folder drop support',
		'Configurable PBKDF2-SHA256 (300k–2M presets, 600k default) and AES-256-GCM chunks (1–16 MiB, 4 MiB default) with 50-byte AAD, optional encrypted notes, Verify Integrity Only mode, and local SHA-256 checksums',
		'Level-0 fflate ZIP bundling with Zip-Slip path sanitization, customizable CSPRNG password & 512-word passphrase generator, anonymized outer filenames, and opt-in safe previews (≤ 5 MiB, blocks HTML/SVG)'
	],
	tech: [
		'SvelteKit',
		'Svelte 5',
		'TypeScript',
		'Tailwind CSS',
		'Web Crypto API',
		'Web Workers',
		'fflate'
	],
	liveUrl: 'https://zeroknowledgefileencryptor.netlify.app/',
	repoUrl: 'https://github.com/bagassatriapambudi/Zero-Knowledge-File-Encryptor',
	privacyNote: '100% local processing · Zero uploads · Zero persistent storage'
}
,
	{
		id: 'safehex',
		title: 'SafeHex',
		shortTagline: 'Read-only archive, binary & hex inspector with entropy, parsers & risk checks',
		category: 'tool',
		badge: 'READ-ONLY',
		description:
			'Archive, binary, and hex inspector running read-only in a Web Worker. Inspect suspicious ZIPs without auto-extracting, verify magic bytes, parse headers, and browse huge binaries.',
		highlights: [
			'Header-only ZIP/JAR/APK/DOCX/XLSX inspection flagging Zip-Slip & zip bombs, plus opt-in single-entry extraction (100 MiB cap, CRC-32 check)',
			'Magic byte matching, toggleable SHA-256/SHA-1 hashes, and read-only header parsers (.zkenc v1, PE/COFF, ELF, WASM, SQLite 3, PNG IHDR)',
			'Virtualized 4 KiB paged hex grid (File.slice()), wildcard hex/UTF-8 search, Shannon entropy map, strings extraction, and JSON/MD report export'
		],
		tech: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind CSS', 'Web Workers', 'DataView API'],
		liveUrl: 'https://safehex.netlify.app/',
		repoUrl: 'https://github.com/bagassatriapambudi/SafeHex',
		privacyNote: '100% local · Read-only, zero auto-extract'
	},
		{
		id: 'pdf-toolkit',
		title: 'PDF Toolkit',
		shortTagline:
			'Merge, split to ZIP, organize, watermark, number PDF pages, and convert images to PDF',
		category: 'tool',
		badge: 'WEB WORKER',
		description:
			'Unified client-side PDF and Image-to-PDF workbench powered by pdf-lib, self-hosted pdfjs-dist, fflate, and Web Workers—complete with zoom previews, blank pages, watermarks, page numbers, metadata, and zero server uploads.',
		highlights: [
			'Unified PDF + image + blank-page grid (merge, reorder, duplicate, rotate, 25-step Undo/Redo, 1400px zoom preview) and split-to-ZIP with Odd, Even & Half-and-Half range presets',
			'Rotation- & CropBox-aware page numbers, text watermarks, and PDF metadata, plus Image-to-PDF with EXIF fix, Grayscale (B&W), and Original / Compact (1600px) / Small (1200px) quality presets',
			'Self-hosted pdf.worker.min.mjs and non-blocking Web Worker processing with cooperative export cancellation to keep large previews and exports responsive'
		],
		tech: [
			'SvelteKit',
			'Svelte 5',
			'TypeScript',
			'Tailwind CSS',
			'pdf-lib',
			'pdfjs-dist',
			'fflate',
			'Web Workers'
		],
		liveUrl: 'https://pdftoolkitwebworker.netlify.app/',
		repoUrl: 'https://github.com/bagassatriapambudi/Pdf-Toolkit',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
		id: 'local-data-studio',
		title: 'Local Data Studio',
		shortTagline: 'In-browser CSV, Excel, and SQLite workbench with SQL playground & charts',
		category: 'tool',
		badge: 'WASM',
		description:
			'CSV, Excel, and SQLite workbench powered by sql.js (WASM), PapaParse, SheetJS, and Chart.js inside a Web Worker with zero server uploads.',
		highlights: [
			'Multi-format import (CSV/TSV/TXT, multi-sheet Excel, SQLite) with leading-zero/long-ID TEXT preservation and built-in sample tables',
			'Virtual scrolling table (5,000-row preview, filter syntax, 3-state sort), one-click data cleaner, and SQL playground (JOIN, GROUP BY, Ctrl+Enter)',
			'Interactive Chart.js visualizations (Bar, Line/Area, Pie, Doughnut, Scatter + PNG export) and .csv, .xlsx, .json, or .sqlite exports'
		],
		tech: [
			'SvelteKit',
			'Svelte 5',
			'TypeScript',
			'Tailwind CSS',
			'sql.js',
			'PapaParse',
			'SheetJS',
			'Chart.js',
			'Web Workers'
		],
		liveUrl: 'https://localdatastudio.netlify.app/',
		repoUrl: 'https://github.com/bagassatriapambudi/Local-Data-Studio',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
		id: 'local-ocr',
		title: 'Local OCR — Image to Text',
		shortTagline: 'Extract editable text from images, camera & multi-page PDFs via Tesseract WASM',
		category: 'tool',
		badge: 'WASM',
		description:
			'Client-side OCR workbench using tesseract.js (WASM) and pdfjs-dist to recognize text from screenshots, receipts, webcam captures, and multi-page PDFs directly in browser memory.',
		highlights: [
			'Batch queue supporting upload, drag-drop, Ctrl+V paste, webcam capture, and multi-page PDF rendering with default Indonesian + English OCR',
			'Preprocessing presets (Document, Receipt, Dark Mode), deskew, Otsu auto-threshold, ROI cropping, and word-level confidence highlights',
			'40-step Undo/Redo, one-click cleanup, Regex Find & Replace, auto entity extraction, and export to TXT, MD, JSON, TSV, hOCR, or Searchable PDF'
		],
		tech: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind CSS', 'tesseract.js', 'pdfjs-dist'],
		liveUrl: 'https://localocrimagetotext.netlify.app/',
		repoUrl: 'https://github.com/bagassatriapambudi/Local-OCR-Image-to-Text',
		privacyNote: '100% local OCR · Zero file uploads'
	},
		{
		id: 'local-scanner',
		title: 'LocalScanner',
		shortTagline: 'Auto-detect document corners, remove shadows, scan KTP/ID cards & export true-scale PDFs',
		category: 'tool',
		badge: 'PURE TS',
		description:
			'Privacy-first document scanner, perspective rectifier, and true-scale PDF 1.4 generator built in Pure TypeScript and Web Workers.',
		highlights: [
			'3-strategy auto corner detection (desk flood-fill, Otsu segmentation, RGB Sobel edges) with 4-corner/edge dragging, 2.6× magnifier loupe, and 3×3 homography warp',
			'Shadow removal via 90th-percentile background tile grid, 6 scan filters (Magic Color, Clean Color, Grayscale, Bradley–Roth B&W, Receipt, Original), and live verification watermark',
			'True-scale PDF 1.4 & ZIP export supporting paired ISO ID-1 KTP/ID cards on A4, book spread splitting with spine overlap, F4/Folio/Letter presets, and max-KB size limits'
		],
		tech: [
			'SvelteKit',
			'Svelte 5',
			'TypeScript',
			'Tailwind CSS',
			'Web Workers',
			'OffscreenCanvas',
			'PDF 1.4 Writer',
			'fflate'
		],
		liveUrl: 'https://localscanner.netlify.app/',
		repoUrl: 'https://github.com/bagassatriapambudi/Local-Scanner',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
		id: 'idphotosheet',
		title: 'IDPhotoSheet',
		shortTagline: 'Biometric ID photo maker, hair edge matting & exact-scale 300 DPI print sheets',
		category: 'tool',
		badge: 'CANVAS',
		description:
			'ID and passport photo maker built with the HTML5 Canvas API and a custom PDF 1.4 writer—crop to exact millimeter sizes, replace backgrounds, and print at true scale.',
		highlights: [
			'Indonesian & international presets (2×3, 3×4, 4×6 cm, 35×45 mm, 2×2 in, custom mm), webcam/clipboard input, biometric guides, and DPI indicator',
			'Studio background replacement with two-sided hair edge matting, halo defringe, color grading, and non-destructive manual touch-up brush',
			'Mix-and-match print sheet packing (4R, 5R, A6–A4, Letter, custom) exported at exact millimeter scale via a native PDF 1.4 writer (150–450 DPI)'
		],
		tech: [
			'SvelteKit',
			'Svelte 5',
			'TypeScript',
			'Tailwind CSS',
			'HTML5 Canvas API',
			'PDF 1.4 Writer'
		],
		liveUrl: 'https://idphotosheet.netlify.app/',
		repoUrl: 'https://github.com/bagassatriapambudi/IDPhotoSheet',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
		id: 'webp-image-converter',
		title: 'WebP Image Converter',
		shortTagline: 'Batch convert and resize images to WebP locally with @jsquash/webp WASM',
		category: 'tool',
		badge: 'WASM',
		description:
			'Fast, client-side batch image converter powered by @jsquash/webp (libwebp WASM), OffscreenCanvas, Web Workers, and fflate for private asset optimization including Safari/iOS.',
		highlights: [
			'Native-speed WebAssembly libwebp encoding via @jsquash/webp for consistent compression across modern browsers',
			'Quality tuning (1%–100% + presets) and resizing by original size, percentage, or custom dimensions with aspect-ratio lock & upscale protection',
			'Non-blocking Web Worker pipeline using OffscreenCanvas, zero-copy ArrayBuffer transfers, and batch .ZIP download via fflate'
		],
		tech: [
			'SvelteKit',
			'Svelte 5',
			'TypeScript',
			'Tailwind CSS',
			'@jsquash/webp',
			'OffscreenCanvas',
			'fflate',
			'Web Workers'
		],
		liveUrl: 'https://webpimageconverterwasm.netlify.app/',
		repoUrl: 'https://github.com/bagassatriapambudi/WebP-Image-Converter',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
		id: 'subtitle-syncer-editor',
		title: 'Subtitle Syncer & Editor',
		shortTagline: 'Edit & sync .srt/.vtt subtitles on a live Web Audio waveform with QA checks',
		category: 'tool',
		badge: 'WEB AUDIO',
		description:
			'Client-side subtitle editor and timing synchronizer powered by the Web Audio API. Shift timings, fix linear drift, drag cues on a waveform, run Regex find & replace, and export .srt or .vtt.',
		highlights: [
			'Local video/audio preview with live subtitle overlay, playback speed controls, and interactive Web Audio waveform cue dragging',
			'Global ms shift, two-point linear drift correction, FPS conversion (23.976/24/25/29.97), and Regex Find & Replace',
			'One-click cleanup, configurable QA checks (overlap, duration, CPS, CPL, lines), 50-step Undo/Redo, progressive rendering, and keyboard shortcuts'
		],
		tech: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'HTML5 Media'],
		liveUrl: 'https://subtitlesyncereditor.netlify.app/',
		repoUrl: 'https://github.com/bagassatriapambudi/Subtitle-Syncer-Editor',
		privacyNote: '100% local processing · Zero uploads'
	}
];
