import { isDemo } from '../../services/demo-storage';
import { Logo } from './logo';
import { Navigation } from './navigation';

export type HeaderProps = {
  isLogPage?: boolean;
};

function Header({ isLogPage }: HeaderProps) {
  return (
    <>
      {isDemo && <aside className="container"><p>Learning demo. Sample listings; favourites and reviews stay in this browser. Sign in with guest@example.com / demo123.</p></aside>}
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Logo />
            </div>
            {!isLogPage && <Navigation />}
          </div>
        </div>
      </header>
    </>
  );
}

export { Header };
