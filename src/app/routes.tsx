/*import { createBrowserRouter } from 'react-router-dom';
import { SplashScreen } from './screens/SplashScreen';
import { SignInScreen } from './screens/SignInScreen';
import { HomeScreen } from './screens/HomeScreen';
import { BouquetBuilderScreen } from './screens/BouquetBuilderScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { CartScreen } from './screens/CartScreen';
import { OrderSummaryScreen } from './screens/OrderSummaryScreen';
import { AddressScreen } from './screens/AddressScreen';
import { PaymentScreen } from './screens/PaymentScreen';
import { OrderConfirmationScreen } from './screens/OrderConfirmationScreen';
import { TrackOrderScreen } from './screens/TrackOrderScreen';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: SplashScreen,
  },
  {
    path: '/signin',
    Component: SignInScreen,
  },
  {
    path: '/home',
    Component: HomeScreen,
  },
  {
    path: '/bouquet-builder',
    Component: BouquetBuilderScreen,
  },
  {
    path: '/product/:id',
    Component: ProductDetailScreen,
  },
  {
    path: '/cart',
    Component: CartScreen,
  },
  {
    path: '/order-summary',
    Component: OrderSummaryScreen,
  },
  {
    path: '/address',
    Component: AddressScreen,
  },
  {
    path: '/payment',
    Component: PaymentScreen,
  },
  {
    path: '/order-confirmation',
    Component: OrderConfirmationScreen,
  },
  {
    path: '/track-order',
    Component: TrackOrderScreen,
  },
]);*/
import { createBrowserRouter } from 'react-router-dom';
import { SplashScreen } from './screens/SplashScreen';
import { SignInScreen } from './screens/SignInScreen';
import { HomeScreen } from './screens/HomeScreen';
import { BouquetBuilderScreen } from './screens/BouquetBuilderScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { CartScreen } from './screens/CartScreen';
import { OrderSummaryScreen } from './screens/OrderSummaryScreen';
import { AddressScreen } from './screens/AddressScreen';
import { PaymentScreen } from './screens/PaymentScreen';
import { OrderConfirmationScreen } from './screens/OrderConfirmationScreen';
import { TrackOrderScreen } from './screens/TrackOrderScreen';

export const router = createBrowserRouter([
  { path: '/', element: <SplashScreen /> },
  { path: '/signin', element: <SignInScreen /> },
  { path: '/home', element: <HomeScreen /> },
  { path: '/bouquet-builder', element: <BouquetBuilderScreen /> },
  { path: '/product/:id', element: <ProductDetailScreen /> },
  { path: '/cart', element: <CartScreen /> },
  { path: '/order-summary', element: <OrderSummaryScreen /> },
  { path: '/address', element: <AddressScreen /> },
  { path: '/payment', element: <PaymentScreen /> },
  { path: '/order-confirmation', element: <OrderConfirmationScreen /> },
  { path: '/track-order', element: <TrackOrderScreen /> },
]);
