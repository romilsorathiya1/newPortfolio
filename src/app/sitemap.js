export default function sitemap() {
    const baseUrl = 'https://romilsorathiya.vercel.app'; // Update with your actual domain

    // Static pages
    const routes = [''].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly',
        priority: 1,
    }));

    // Project pages
    const projects = [
        'essence-of-you',
        'essence-clean',
        'tools-io',
        'gemini-clone',
        'attendance-system',
        'ingenious-techworks',
        'university-website',
        'job-portal',
        'basti-ki-pathshala',
        'tic-tac-toe',
        'qr-code-generator',
        'us-agrishield',
    ].map((project) => ({
        url: `${baseUrl}/projects/${project}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    return [...routes, ...projects];
}
