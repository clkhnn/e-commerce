import { useEffect } from 'react';
import { Switch, Route, useLocation } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import ShopPage from '../pages/ShopPage.jsx';
import ProductDetailPage from '../pages/ProductDetailPage.jsx';
import ContactPage from '../pages/ContactPage.jsx';
import TeamPage from '../pages/TeamPage.jsx';
import AboutPage from '../pages/AboutPage';
import SignupPage from '../pages/SignupPage';

function TemporaryPage({ title }) {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-10">
      <h1 className="text-2xl font-bold text-[#252B42]">
        {title}
      </h1>

      <p className="mt-2 text-[#737373]">
        Deneme sürüşü
      </p>
    </section>
  );
}

function PageContent() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <main className="w-full flex-1">
      <Switch>
        <Route
          exact
          path="/"
          component={HomePage}
        />

        <Route
          exact
          path="/shop"
          component={ShopPage}
        />

        <Route
          path="/product/:id"
          component={ProductDetailPage}
        />

        <Route exact path="/about" component={AboutPage} />

        <Route
          exact
          path="/team"
          component={TeamPage}
        />
        <Route
          path="/blog"
          render={() => <TemporaryPage title="Blog" />}
        />
        <Route
          exact
          path="/contact"
          component={ContactPage}
        />
        <Route
          path="/pages"
          render={() => <TemporaryPage title="Pages" />}
        />
        <Route
          exact
          path="/signup"
          component={SignupPage}
        />
        <Route
          path="/login"
          render={() => <TemporaryPage title="Login / Register" />}
        />

        <Route
          path="/cart"
          render={() => <TemporaryPage title="Shopping Cart" />}
        />

        <Route
          path="/favorites"
          render={() => <TemporaryPage title="Favorites" />}
        />

        <Route
          render={() => <TemporaryPage title="Page Not Found" />}
        />
      </Switch>
    </main>
  );
}

export default PageContent;