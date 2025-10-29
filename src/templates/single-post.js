import * as React from "react"

import Layout from "../components/layout"
import Seo from "../components/seo"

const SinglePost = () => (
  <Layout>
    <Seo title="Пост 1" />
    <div>
      <h1>Пост 1</h1>
    </div>
  </Layout>
)

export const Head = () => <Seo title="Пост 1" />

export default SinglePost
