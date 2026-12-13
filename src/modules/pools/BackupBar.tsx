import { Component } from 'react';
import { Alert, Button, ButtonVariant, FileButton } from '../../shared/ui';
import type { BackupService } from '../pool/application/BackupService';
import { FileDownload } from './FileDownload';
import { HomeText } from './HomeText';

export class BackupBar extends Component<{ backup: BackupService }, { message: string | null }> {
  override state = { message: null as string | null };

  private readonly load = async (file: File) => {
    try {
      this.props.backup.import(await file.text());
      this.setState({ message: HomeText.imported });
    } catch {
      this.setState({ message: HomeText.invalidBackup });
    }
  };

  override render() {
    return (
      <footer className="mt-8 flex flex-col items-center gap-3">
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            variant={ButtonVariant.Ghost}
            onClick={() => FileDownload.json(HomeText.backupFile, this.props.backup.export())}
          >
            {HomeText.export}
          </Button>
          <FileButton label={HomeText.import} accept=".json,application/json" onFile={this.load} />
        </div>
        <Alert message={this.state.message} />
      </footer>
    );
  }
}
