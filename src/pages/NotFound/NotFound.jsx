import Layout from "../../components/layout/Layout";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Layout>
      <div className="page">
        <h1>404</h1>
        <p>Page not found</p>
        <Link className="btn" to="/">
          Back Home
        </Link>
      </div>
    </Layout>
  );
}
