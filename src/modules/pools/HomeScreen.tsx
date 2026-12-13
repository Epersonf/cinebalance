import { Component } from 'react';
import type { AppServices } from '../../app/AppServices';
import { Route } from '../../app/Route';
import { Screen } from '../../app/Screen';
import { CommonText } from '../../shared/constants/CommonText';
import { Button, Logo } from '../../shared/ui';
import { HelpButton } from '../help';
import { BackupBar } from './BackupBar';
import { HomeText } from './HomeText';
import { PoolCard } from './PoolCard';

export class HomeScreen extends Component<{ services: AppServices }> {
  override render() {
    const { store, navigator, backup } = this.props.services;
    return (
      <>
        <header className="marquee mb-8 flex flex-col items-center gap-1 text-center">
          <Logo />
          <p className="title neon text-5xl sm:text-6xl">{CommonText.appName}</p>
          <p className="text-cream/70">{HomeText.tagline}</p>
        </header>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h1 className="title text-2xl">{HomeText.title}</h1>
          <HelpButton />
        </div>
        {store.pools.length === 0 && <p className="story mb-4 text-center">{HomeText.empty}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {store.pools.map((pool, index) => (
            <PoolCard
              key={pool.id}
              pool={pool}
              delay={index}
              onOpen={() => navigator.go(new Route(Screen.Urn, pool.id))}
              onDelete={() => store.delete(pool.id)}
            />
          ))}
        </div>
        <Button className="mt-6 w-full" onClick={() => navigator.go(new Route(Screen.Wizard))}>
          {HomeText.create}
        </Button>
        <BackupBar backup={backup} />
      </>
    );
  }
}
