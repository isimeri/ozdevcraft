import styles from "./Sidebar.module.css";

function Sidebar({tagFilter, handleChange}) {
  return (
    <div className={styles.sidebar}>
      <div className={styles["filters-container"]}>
        <p>Filters</p>
        <label htmlFor="filter-by-all" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-all" value="all" checked={!tagFilter} onChange={handleChange} /> all
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-html" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-html" value="html" checked={tagFilter === "html"} onChange={handleChange} /> html
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-css" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-css" value="css" checked={tagFilter === "css"} onChange={handleChange} /> css
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-javascript" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-javascript" value="javascript" checked={tagFilter === "javascript"} onChange={handleChange} /> javascript
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-react" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-react" value="react" checked={tagFilter === "react"} onChange={handleChange} /> react
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-node" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-node" value="node" checked={tagFilter === "node"} onChange={handleChange} /> node + express
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-php" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-php" value="php" checked={tagFilter === "php"} onChange={handleChange} /> php
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-laravel" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-laravel" value="laravel" checked={tagFilter === "laravel"} onChange={handleChange} /> laravel
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-python" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-python" value="python" checked={tagFilter === "python"} onChange={handleChange} /> python
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-sql" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-sql" value="sql" checked={tagFilter === "sql"} onChange={handleChange} /> sql
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-nosql" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-nosql" value="nosql" checked={tagFilter === "nosql"} onChange={handleChange} /> nosql
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-api" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-api" value="api" checked={tagFilter === "api"} onChange={handleChange} /> api
          <span className={styles['custom-radio']}></span>
        </label>
        <label htmlFor="filter-by-oop" className={styles['filter-label']}>
          <input type="radio" name="tag" id="filter-by-oop" value="oop" checked={tagFilter === "oop"} onChange={handleChange} /> oop
          <span className={styles['custom-radio']}></span>
        </label>
      </div>
    </div>
  )
}

export default Sidebar;