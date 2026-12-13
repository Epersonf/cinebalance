import type { DrawShow } from '../modules/draw/DrawShow';
import { Screen } from './Screen';

export class Route {
  constructor(
    readonly screen: Screen = Screen.Home,
    readonly poolId = '',
    readonly show: DrawShow | null = null,
  ) {}
}
