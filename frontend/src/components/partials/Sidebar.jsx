import styles from "./Sidebar.module.css";

function Sidebar({tagFilter, handleChange}) {
  return (
    <div className={styles.sidebar}>
      <div className={styles["filters-container"]}>
        <p>Filters</p>
        <label htmlFor="filter-by-all">
          <input type="radio" name="tag" id="filter-by-all" value="all" checked={!tagFilter} onChange={handleChange} /> all
        </label>
        <label htmlFor="filter-by-html">
          <input type="radio" name="tag" id="filter-by-html" value="html" checked={tagFilter === "html"} onChange={handleChange} /> html
        </label>
        <label htmlFor="filter-by-css">
          <input type="radio" name="tag" id="filter-by-css" value="css" checked={tagFilter === "css"} onChange={handleChange} /> css
        </label>
        <label htmlFor="filter-by-javascript">
          <input type="radio" name="tag" id="filter-by-javascript" value="javascript" checked={tagFilter === "javascript"} onChange={handleChange} /> javascript
        </label>
        <label htmlFor="filter-by-react">
          <input type="radio" name="tag" id="filter-by-react" value="react" checked={tagFilter === "react"} onChange={handleChange} /> react
        </label>
        <label htmlFor="filter-by-node">
          <input type="radio" name="tag" id="filter-by-node" value="node" checked={tagFilter === "node"} onChange={handleChange} /> node + express
        </label>
        <label htmlFor="filter-by-php">
          <input type="radio" name="tag" id="filter-by-php" value="php" checked={tagFilter === "php"} onChange={handleChange} /> php
        </label>
        <label htmlFor="filter-by-laravel">
          <input type="radio" name="tag" id="filter-by-laravel" value="laravel" checked={tagFilter === "laravel"} onChange={handleChange} /> laravel
        </label>
        <label htmlFor="filter-by-python">
          <input type="radio" name="tag" id="filter-by-python" value="python" checked={tagFilter === "python"} onChange={handleChange} /> python
        </label>
        <label htmlFor="filter-by-sql">
          <input type="radio" name="tag" id="filter-by-sql" value="sql" checked={tagFilter === "sql"} onChange={handleChange} /> sql
        </label>
        <label htmlFor="filter-by-nosql">
          <input type="radio" name="tag" id="filter-by-nosql" value="nosql" checked={tagFilter === "nosql"} onChange={handleChange} /> nosql
        </label>
        <label htmlFor="filter-by-api">
          <input type="radio" name="tag" id="filter-by-api" value="api" checked={tagFilter === "api"} onChange={handleChange} /> api
        </label>
        <label htmlFor="filter-by-oop">
          <input type="radio" name="tag" id="filter-by-oop" value="oop" checked={tagFilter === "oop"} onChange={handleChange} /> oop
        </label>
      </div>
    </div>
  )
}

export default Sidebar;