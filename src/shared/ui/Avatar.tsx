import { Component } from 'react';
import { AvatarType } from '../../modules/pool/domain/AvatarType';

interface Props {
  name: string;
  color: string;
  type: AvatarType;
  value: string;
}

export class Avatar extends Component<Props> {
  private static readonly photoPrefix = 'data:image/';

  override render() {
    const { name, color, type, value } = this.props;
    const photo = type === AvatarType.Photo && value.startsWith(Avatar.photoPrefix);
    return (
      <span className="avatar" style={{ borderColor: color }} title={name}>
        {photo ? <img src={value} alt={name} /> : <span aria-hidden>{value}</span>}
      </span>
    );
  }
}
