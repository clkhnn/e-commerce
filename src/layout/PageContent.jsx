import { Switch, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import ShopPage from '../pages/ShopPage.jsx';

function TemporaryPage({title}) {
    return(
        <section className ="mx-auto w-full max-w-[1200px] px-4 py-10">
            <h1 className="text-2xl font-bold text-[#252B42]">
                {title}
            </h1>

            <p className="mt-2 text-[#737373]">
                Deneme sürüşü
            </p>
        </section>
    );
}

function PageContent(){
    return(
        <main className="w-full flex-1">
            <Switch>
                <Route
                exact
                path="/"
                component={HomePage}
                />
                <Route
                path="/shop"
                component={ShopPage}
                />
                <Route
                path="/about"
                render={() => <TemporaryPage title="About" />}
                />
                <Route
                path="/blog"
                render={() => <TemporaryPage title="Blog" />}
                />
                <Route
                path="/contact"
                render={() => <TemporaryPage title="Contact" />}
                />
                <Route
                path="/pages"
                render={() => <TemporaryPage title="Pages" />}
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