export class FileDownload {
  private static readonly mimeType = 'application/json';

  static json(name: string, content: string): void {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([content], { type: FileDownload.mimeType }));
    link.download = name;
    link.click();
    URL.revokeObjectURL(link.href);
  }
}
