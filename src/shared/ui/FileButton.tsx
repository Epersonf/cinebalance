import { Component, type InputHTMLAttributes } from 'react';

type Props = Pick<InputHTMLAttributes<HTMLInputElement>, 'accept' | 'capture'> & {
  label: string;
  onFile: (file: File) => void;
};

export class FileButton extends Component<Props> {
  override render() {
    const { label, onFile, ...input } = this.props;
    return (
      <label className="btn btn-ghost cursor-pointer text-sm">
        {label}
        <input
          {...input}
          type="file"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) onFile(file);
          }}
        />
      </label>
    );
  }
}
