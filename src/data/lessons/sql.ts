import type { Lesson } from './types'

export const sqlLessons: Lesson[] = [
  {
    id: 'sql-joins',
    slug: 'joins-and-relationships',
    title: 'SQL JOINs: Master Every Type',
    description: 'Go beyond INNER JOIN. Understand every join type, how they handle NULLs, performance implications, and when to use each in real-world scenarios.',
    difficulty: 'intermediate',
    readingTime: 20,
    xp: 200,
    prerequisites: ['basic SELECT queries', 'tables and columns'],
    tags: ['sql', 'joins', 'relationships', 'postgresql', 'performance'],
    keyTakeaways: [
      'INNER JOIN returns only matching rows — LEFT/RIGHT JOIN preserve all rows from one side',
      'FULL OUTER JOIN returns all rows from both tables, NULLs where no match exists',
      'Self-joins let you query hierarchical data like org charts or category trees',
      'CROSS JOIN generates a Cartesian product — use carefully, can be O(n×m) rows',
      'Always join on indexed columns — a join on an unindexed FK can kill performance',
    ],
    sections: [
      {
        type: 'text',
        title: 'Understanding JOIN Logic',
        content: 'A JOIN combines rows from two or more tables based on a related column. Think of it as a lookup: "for each row in table A, find matching rows in table B based on this condition."\n\nThe key insight: **different JOIN types differ only in how they handle rows that don\'t match the condition**. INNER JOIN drops non-matching rows. OUTER JOINs preserve them, filling missing columns with NULL.',
      },
      {
        type: 'code',
        title: 'Sample Schema',
        lang: 'sql',
        filename: 'schema.sql',
        code: `-- We'll use these tables throughout this lesson
CREATE TABLE customers (
    id         SERIAL PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(255) UNIQUE,
    country    VARCHAR(50)
);

CREATE TABLE orders (
    id          SERIAL PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(id),
    total       DECIMAL(10,2),
    status      VARCHAR(20) DEFAULT 'pending',
    created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
    id         SERIAL PRIMARY KEY,
    order_id   INTEGER REFERENCES orders(id),
    product_id INTEGER REFERENCES products(id),
    quantity   INTEGER,
    unit_price DECIMAL(10,2)
);

CREATE TABLE products (
    id       SERIAL PRIMARY KEY,
    name     VARCHAR(200),
    category VARCHAR(50),
    price    DECIMAL(10,2),
    stock    INTEGER DEFAULT 0
);

-- Sample data
INSERT INTO customers VALUES
  (1, 'Alice', 'alice@example.com', 'US'),
  (2, 'Bob', 'bob@example.com', 'UK'),
  (3, 'Carol', 'carol@example.com', 'CA'),
  (4, 'Dave', null, 'AU'); -- note: no email

-- Bob and Carol have no orders (will be important for outer joins)
INSERT INTO orders VALUES
  (1, 1, 150.00, 'completed', '2024-01-15'),
  (2, 1, 89.99, 'pending', '2024-02-01'),
  (3, 4, 250.00, 'completed', '2024-01-20');`,
      },
      {
        type: 'code',
        title: 'INNER JOIN vs LEFT JOIN',
        lang: 'sql',
        filename: 'join-types.sql',
        code: `-- INNER JOIN: only rows with matches on BOTH sides
SELECT c.name, o.id as order_id, o.total
FROM customers c
INNER JOIN orders o ON o.customer_id = c.id;
-- Result: Alice (2 rows), Dave (1 row)
-- Bob and Carol NOT included — they have no orders

-- LEFT JOIN: all rows from LEFT table, NULLs where no match
SELECT c.name, o.id as order_id, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;
-- Result: Alice (2 rows), Bob (null order), Carol (null order), Dave (1 row)
-- All customers appear — those without orders get NULL

-- Find customers with NO orders (the NULL trick)
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL; -- only rows where join found no match
-- Result: Bob, Carol

-- RIGHT JOIN: opposite of LEFT — all rows from RIGHT table
-- Rarely used; just swap the tables and use LEFT JOIN instead

-- FULL OUTER JOIN: all rows from BOTH tables
SELECT c.name, o.id as order_id
FROM customers c
FULL OUTER JOIN orders o ON o.customer_id = c.id;
-- Returns all customers AND all orders
-- Customers without orders: NULL order_id
-- Orders without customers: NULL name (orphaned records)`,
      },
      {
        type: 'code',
        title: 'Multi-Table Joins',
        lang: 'sql',
        filename: 'multi-joins.sql',
        code: `-- Join 3+ tables: customer → orders → order_items → products
SELECT
    c.name                      AS customer,
    o.id                        AS order_id,
    p.name                      AS product,
    oi.quantity,
    oi.unit_price,
    (oi.quantity * oi.unit_price) AS line_total
FROM customers c
JOIN orders o         ON o.customer_id = c.id
JOIN order_items oi   ON oi.order_id   = o.id
JOIN products p       ON p.id          = oi.product_id
WHERE o.status = 'completed'
ORDER BY c.name, o.id;

-- Order matters for performance but not correctness
-- The query planner will reorder joins for efficiency
-- You can influence this with JOIN hints, but usually don't need to

-- Mix JOIN types
-- Get all customers with their order count (including 0)
SELECT
    c.name,
    COUNT(o.id) AS order_count, -- COUNT ignores NULLs
    COALESCE(SUM(o.total), 0) AS total_spent
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY total_spent DESC;`,
      },
      {
        type: 'code',
        title: 'Self-Joins for Hierarchical Data',
        lang: 'sql',
        filename: 'self-join.sql',
        code: `-- Employees table with self-referential manager_id
CREATE TABLE employees (
    id         INTEGER PRIMARY KEY,
    name       VARCHAR(100),
    role       VARCHAR(50),
    manager_id INTEGER REFERENCES employees(id) -- NULL for CEO
);

INSERT INTO employees VALUES
  (1, 'Alice', 'CEO', NULL),
  (2, 'Bob', 'VP Engineering', 1),
  (3, 'Carol', 'VP Sales', 1),
  (4, 'Dave', 'Engineer', 2),
  (5, 'Eve', 'Engineer', 2),
  (6, 'Frank', 'Sales Rep', 3);

-- Self-join: pair each employee with their manager
SELECT
    e.name    AS employee,
    e.role,
    m.name    AS manager,
    m.role    AS manager_role
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id -- same table, aliased twice
ORDER BY m.name NULLS LAST, e.name;

-- Find all employees and their manager's manager (grandparent)
SELECT
    e.name   AS employee,
    m.name   AS manager,
    gm.name  AS manager_of_manager
FROM employees e
LEFT JOIN employees m  ON m.id  = e.manager_id
LEFT JOIN employees gm ON gm.id = m.manager_id;

-- For unlimited depth hierarchies, use recursive CTEs (see window functions lesson)`,
      },
      {
        type: 'code',
        title: 'CROSS JOIN and Its Use Cases',
        lang: 'sql',
        filename: 'cross-join.sql',
        code: `-- CROSS JOIN: every row from A combined with every row from B
-- 4 customers × 3 products = 12 rows
SELECT c.name, p.name
FROM customers c
CROSS JOIN products p;

-- Use case 1: generate a date range for reporting
WITH date_series AS (
    SELECT generate_series(
        '2024-01-01'::date,
        '2024-12-31'::date,
        '1 day'::interval
    )::date AS day
)
SELECT d.day, COALESCE(COUNT(o.id), 0) AS orders
FROM date_series d
LEFT JOIN orders o ON o.created_at::date = d.day
GROUP BY d.day
ORDER BY d.day;
-- Fills in zeros for days with no orders — CROSS JOIN approach

-- Use case 2: Pair all products with all discount tiers
SELECT
    p.name,
    p.price,
    t.tier,
    t.discount_pct,
    p.price * (1 - t.discount_pct/100.0) AS discounted_price
FROM products p
CROSS JOIN (
    VALUES ('bronze', 5), ('silver', 10), ('gold', 20)
) AS t(tier, discount_pct);`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'JOIN Performance Gotchas',
        content: `1. **Always join on indexed columns** — joining on unindexed FKs does a sequential scan. Add indexes on foreign keys.\n\n2. **Filter early, not after the join** — put WHERE conditions in the JOIN's ON clause when possible to reduce rows before the join.\n\n3. **EXPLAIN ANALYZE is your friend** — always check the query plan for large tables. Look for "Seq Scan" on large tables — that's the red flag.\n\n4. **NULLs in join keys** — NULL != NULL in SQL. Rows with NULL join keys never match, even in OUTER JOINs. Use COALESCE if you need NULL to match.`,
      },
      {
        type: 'quiz',
        question: 'You want all customers and their orders, including customers with zero orders. Which JOIN type do you use, and where do you put customers in the query?',
        choices: [
          'INNER JOIN — all customers will appear because they all have foreign keys',
          'RIGHT JOIN with orders on the left side',
          'LEFT JOIN with customers on the LEFT side — so all customers appear even if no matching order exists',
          'FULL OUTER JOIN — to get data from both directions',
        ],
        answer: 2,
        hint: 'LEFT JOIN preserves ALL rows from the LEFT table. Put the table you want to keep completely on the left.',
      },
      {
        type: 'exercise',
        title: 'E-Commerce Query Challenge',
        task: `Using the schema from this lesson, write these queries:
1. Find the top 5 customers by total spending, including customers who spent $0
2. Find all products that have never been ordered
3. Show each product with the number of orders it appears in and the average quantity ordered
4. Find customers who placed orders in January 2024 but NOT in February 2024
5. Bonus: For each country, find the customer with the highest total spending`,
        hint: 'Query 2: LEFT JOIN products to order_items WHERE order_items.id IS NULL. Query 4: Use NOT EXISTS or LEFT JOIN on February orders WHERE order_id IS NULL. Query 5: Use a correlated subquery or window function (ROW_NUMBER OVER PARTITION BY country).',
      },
    ],
  },
  {
    id: 'sql-window-functions',
    slug: 'window-functions',
    title: 'Window Functions: SQL\'s Most Powerful Feature',
    description: 'Window functions perform calculations across rows related to the current row without collapsing them. Essential for rankings, running totals, and time-series analysis.',
    difficulty: 'advanced',
    readingTime: 24,
    xp: 275,
    prerequisites: ['joins-and-relationships', 'GROUP BY aggregations'],
    tags: ['sql', 'window-functions', 'analytics', 'ranking', 'partitioning'],
    keyTakeaways: [
      'OVER() clause defines the window — what rows to calculate across',
      'PARTITION BY divides the result into groups (like GROUP BY but without collapsing rows)',
      'ORDER BY inside OVER() defines row ordering within the window',
      'ROW_NUMBER, RANK, DENSE_RANK for different ranking behaviors with ties',
      'LAG and LEAD access values from previous and next rows without a self-join',
    ],
    sections: [
      {
        type: 'text',
        title: 'Window Functions vs GROUP BY',
        content: 'GROUP BY aggregates rows into groups — you get one output row per group. Window functions perform aggregations **without collapsing rows** — you keep all rows and add a calculated value to each.\n\nThis is the fundamental difference: `GROUP BY` returns fewer rows. `OVER()` returns the same number of rows as the input, with an added calculated column.',
      },
      {
        type: 'code',
        title: 'The OVER() Clause',
        lang: 'sql',
        filename: 'over-clause.sql',
        code: `-- Problem: show each order WITH the customer's total spent
-- With GROUP BY (wrong approach — can't show individual orders):
SELECT customer_id, SUM(total) AS total_spent
FROM orders
GROUP BY customer_id; -- loses individual order rows

-- With window function (correct):
SELECT
    id,
    customer_id,
    total,
    SUM(total) OVER (PARTITION BY customer_id) AS customer_total,
    total / SUM(total) OVER (PARTITION BY customer_id) AS pct_of_customer_total
FROM orders;
-- Each row keeps its own data AND shows the partition-level aggregate
-- Result:
-- id | customer_id | total | customer_total | pct_of_customer_total
-- 1  | 1           | 150   | 239.99         | 0.625
-- 2  | 1           | 89.99 | 239.99         | 0.375
-- 3  | 4           | 250   | 250.00         | 1.000

-- Empty OVER() — window spans all rows
SELECT
    id,
    total,
    SUM(total) OVER () AS grand_total,
    total / SUM(total) OVER () AS pct_of_grand_total
FROM orders;`,
      },
      {
        type: 'code',
        title: 'Ranking Functions',
        lang: 'sql',
        filename: 'ranking.sql',
        code: `-- ROW_NUMBER: unique number per row (no ties)
-- RANK: same rank for ties, but skips next ranks (1,1,3)
-- DENSE_RANK: same rank for ties, consecutive (1,1,2)

WITH scored_products AS (
    SELECT
        p.name,
        p.category,
        SUM(oi.quantity * oi.unit_price) AS revenue
    FROM products p
    JOIN order_items oi ON oi.product_id = p.id
    GROUP BY p.id, p.name, p.category
)
SELECT
    name,
    category,
    revenue,
    ROW_NUMBER() OVER (ORDER BY revenue DESC) AS row_num,
    RANK()       OVER (ORDER BY revenue DESC) AS rank,
    DENSE_RANK() OVER (ORDER BY revenue DESC) AS dense_rank,
    -- Rank within each category
    RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rank_in_category
FROM scored_products;

-- Common use case: Get top N per category
WITH ranked AS (
    SELECT
        *,
        ROW_NUMBER() OVER (
            PARTITION BY category
            ORDER BY revenue DESC
        ) AS rn
    FROM scored_products
)
SELECT * FROM ranked WHERE rn <= 3; -- top 3 per category`,
      },
      {
        type: 'code',
        title: 'Running Totals and Moving Averages',
        lang: 'sql',
        filename: 'running-aggregates.sql',
        code: `-- Running total (cumulative sum)
SELECT
    created_at::date AS order_date,
    total,
    SUM(total) OVER (
        ORDER BY created_at
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        -- Default when ORDER BY is present — this is the default frame
    ) AS running_total
FROM orders
ORDER BY created_at;

-- 7-day moving average
SELECT
    created_at::date,
    total,
    AVG(total) OVER (
        ORDER BY created_at
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW -- 7 rows: current + 6 before
    ) AS moving_avg_7d
FROM orders;

-- Frame types:
-- ROWS: count literal rows
-- RANGE: count rows with values in range (affected by ORDER BY value)
-- GROUPS: count distinct ORDER BY value groups

-- Cumulative percentage
SELECT
    name,
    revenue,
    SUM(revenue) OVER (ORDER BY revenue DESC) AS cumulative_revenue,
    SUM(revenue) OVER (ORDER BY revenue DESC) /
        SUM(revenue) OVER () * 100 AS cumulative_pct
FROM scored_products
ORDER BY revenue DESC;
-- Identifies your top products contributing 80% of revenue (Pareto analysis)`,
      },
      {
        type: 'code',
        title: 'LAG and LEAD: Access Adjacent Rows',
        lang: 'sql',
        filename: 'lag-lead.sql',
        code: `-- LAG: access value from previous row
-- LEAD: access value from next row
-- No self-join needed!

SELECT
    created_at::date AS date,
    total,
    LAG(total) OVER (ORDER BY created_at)  AS prev_order_total,
    LEAD(total) OVER (ORDER BY created_at) AS next_order_total,

    -- Calculate day-over-day change
    total - LAG(total) OVER (ORDER BY created_at) AS change_from_prev,

    -- Percentage change
    ROUND(
        (total - LAG(total) OVER (ORDER BY created_at)) /
        LAG(total) OVER (ORDER BY created_at) * 100, 2
    ) AS pct_change
FROM orders
ORDER BY created_at;

-- LAG with offset and default value
-- LAG(column, offset, default)
SELECT
    date,
    revenue,
    LAG(revenue, 1, 0) OVER (ORDER BY date) AS prev_day,
    LAG(revenue, 7, 0) OVER (ORDER BY date) AS week_ago,
    -- Week-over-week growth
    revenue - LAG(revenue, 7, 0) OVER (ORDER BY date) AS wow_change
FROM daily_revenue;

-- Per-customer lag
SELECT
    customer_id,
    created_at,
    total,
    LAG(total) OVER (
        PARTITION BY customer_id  -- reset for each customer
        ORDER BY created_at
    ) AS prev_order_by_customer,
    -- Days since last order
    created_at - LAG(created_at) OVER (
        PARTITION BY customer_id
        ORDER BY created_at
    ) AS days_since_last_order
FROM orders;`,
      },
      {
        type: 'code',
        title: 'FIRST_VALUE, LAST_VALUE, NTH_VALUE',
        lang: 'sql',
        filename: 'value-functions.sql',
        code: `-- FIRST_VALUE: first value in the window partition
SELECT
    customer_id,
    created_at,
    total,
    FIRST_VALUE(total) OVER (
        PARTITION BY customer_id
        ORDER BY created_at
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS first_order_total,

    LAST_VALUE(total) OVER (
        PARTITION BY customer_id
        ORDER BY created_at
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
        -- IMPORTANT: must specify full frame for LAST_VALUE
        -- Default frame stops at current row — LAST_VALUE would just be current row!
    ) AS last_order_total
FROM orders;

-- NTILE: divide rows into N buckets
SELECT
    name,
    revenue,
    NTILE(4) OVER (ORDER BY revenue DESC) AS quartile
    -- 1 = top 25%, 4 = bottom 25%
FROM products_revenue;

-- PERCENT_RANK and CUME_DIST
SELECT
    name,
    salary,
    PERCENT_RANK() OVER (ORDER BY salary) AS percentile,
    -- 0 for lowest, 1 for highest
    CUME_DIST() OVER (ORDER BY salary) AS cumulative_distribution
    -- Fraction of rows with value <= current row
FROM employees;`,
      },
      {
        type: 'code',
        title: 'Recursive CTEs for Hierarchical Data',
        lang: 'sql',
        filename: 'recursive-cte.sql',
        code: `-- Recursive CTE: traverse hierarchy without knowing depth
WITH RECURSIVE org_tree AS (
    -- Base case: start with CEO (no manager)
    SELECT
        id,
        name,
        role,
        manager_id,
        0 AS depth,
        name::text AS path
    FROM employees
    WHERE manager_id IS NULL

    UNION ALL

    -- Recursive case: join each employee to their manager row
    SELECT
        e.id,
        e.name,
        e.role,
        e.manager_id,
        ot.depth + 1,
        ot.path || ' > ' || e.name
    FROM employees e
    JOIN org_tree ot ON ot.id = e.manager_id
)
SELECT
    REPEAT('  ', depth) || name AS indented_name,
    role,
    depth,
    path
FROM org_tree
ORDER BY path;

-- Result:
-- Alice (CEO)
--   Bob (VP Engineering)
--     Dave (Engineer)
--     Eve (Engineer)
--   Carol (VP Sales)
--     Frank (Sales Rep)

-- Recursive CTE for number series (alternative to generate_series)
WITH RECURSIVE nums AS (
    SELECT 1 AS n
    UNION ALL
    SELECT n + 1 FROM nums WHERE n < 100
)
SELECT * FROM nums;`,
      },
      {
        type: 'quiz',
        question: 'You want to find each order\'s total as a percentage of that customer\'s total spending. Which approach is correct?',
        choices: [
          'Use GROUP BY customer_id — then calculate the percentage in application code',
          'Self-join orders to itself on customer_id and aggregate',
          'Use SUM(total) OVER (PARTITION BY customer_id) to get the customer total without collapsing rows, then divide each order\'s total by that',
          'Use a subquery for each row to calculate the customer total (correlated subquery)',
        ],
        answer: 2,
        hint: 'You need the individual order rows AND the customer-level total simultaneously. Only window functions give you both.',
      },
      {
        type: 'exercise',
        title: 'Sales Analytics Dashboard Queries',
        task: `Write these analytics queries using window functions:
1. Month-over-month revenue growth: show each month's revenue and % change from previous month
2. Rolling 3-month average revenue
3. For each product, show its rank in its category and its revenue as % of category total
4. Find the first and last order date for each customer, and the average days between orders
5. Identify customers who haven't ordered in 90+ days but had ordered regularly before (cohort analysis)
6. Bonus: Implement a session analysis — group user events into sessions where events more than 30 minutes apart start a new session`,
        hint: 'For #1 use LAG(revenue, 1) OVER (ORDER BY month). For #4 use FIRST_VALUE and LAST_VALUE, plus AVG of LAG differences. For #5 use MAX(created_at) per customer and compare to NOW().',
      },
    ],
  },
  {
    id: 'sql-indexing',
    slug: 'indexes-and-query-optimization',
    title: 'Indexes & Query Optimization',
    description: 'Understand how database indexes work under the hood, how to design them for your access patterns, and how to read query execution plans.',
    difficulty: 'advanced',
    readingTime: 22,
    xp: 250,
    prerequisites: ['window-functions'],
    tags: ['sql', 'indexes', 'performance', 'query-optimization', 'explain', 'btree'],
    keyTakeaways: [
      'B-tree indexes are the default — balanced tree structure enabling O(log n) lookups',
      'Indexes have costs: write overhead, storage, and planner confusion on low-selectivity columns',
      'Composite indexes follow the leftmost prefix rule — column order matters',
      'Covering indexes eliminate table lookups by including all needed columns',
      'EXPLAIN ANALYZE shows you exactly how PostgreSQL executes your query',
    ],
    sections: [
      {
        type: 'text',
        title: 'How B-Tree Indexes Work',
        content: 'A B-tree (balanced tree) index is like a sorted version of your column that the database maintains separately. Instead of scanning all rows, the database can binary search the index to find matching values in O(log n) time, then follow a pointer to the actual row.\n\nEvery index is a trade-off:\n- **Reads faster** — the database can find rows without scanning the whole table\n- **Writes slower** — every INSERT/UPDATE/DELETE must also update the index\n- **More storage** — indexes can be as large as the table itself\n\nIndex wisely: put indexes on columns you filter, join, or sort on frequently. Don\'t index every column.',
      },
      {
        type: 'code',
        title: 'Creating Effective Indexes',
        lang: 'sql',
        filename: 'indexes.sql',
        code: `-- Simple index on a column you filter frequently
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);

-- Unique index (also enforces uniqueness constraint)
CREATE UNIQUE INDEX idx_customers_email ON customers(email);

-- Composite index: filter by status AND sort by created_at
CREATE INDEX idx_orders_status_created ON orders(status, created_at DESC);
-- Efficient for: WHERE status = 'pending' ORDER BY created_at DESC
-- Leftmost prefix rule: also efficient for: WHERE status = 'pending'
-- NOT efficient for: WHERE created_at > '2024-01-01' (skips first column)

-- Covering index: include all columns you SELECT to avoid table lookup
CREATE INDEX idx_orders_covering ON orders(customer_id, status)
    INCLUDE (total, created_at);
-- SELECT total, created_at FROM orders WHERE customer_id = 1 AND status = 'pending'
-- Can be answered entirely from the index — no table access needed

-- Partial index: only index a subset of rows (excellent for low-cardinality conditions)
CREATE INDEX idx_orders_pending ON orders(created_at)
    WHERE status = 'pending';
-- Much smaller index than indexing all orders
-- Efficient when most queries filter on pending status

-- Expression index
CREATE INDEX idx_orders_month ON orders(DATE_TRUNC('month', created_at));
-- Enables efficient: WHERE DATE_TRUNC('month', created_at) = '2024-01-01'
-- Without this index, the expression would prevent index use`,
      },
      {
        type: 'code',
        title: 'EXPLAIN ANALYZE: Reading Query Plans',
        lang: 'sql',
        filename: 'explain.sql',
        code: `-- EXPLAIN: shows the plan without executing
-- EXPLAIN ANALYZE: executes and shows actual vs estimated stats
-- EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON): full detail

EXPLAIN ANALYZE
SELECT c.name, COUNT(o.id) AS order_count
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE c.country = 'US'
GROUP BY c.id, c.name;

/* Example output:
HashAggregate  (cost=24.50..25.50 rows=100 width=40)
               (actual time=1.234..1.256 rows=3 loops=1)
  Group Key: c.id, c.name
  ->  Hash Left Join  (cost=12.25..22.50 rows=200 width=36)
                      (actual time=0.456..1.123 rows=5 loops=1)
        Hash Cond: (o.customer_id = c.id)
        ->  Seq Scan on orders  (cost=0..8.00 rows=200 width=8)
                                (actual time=0.021..0.089 rows=3 loops=1)
        ->  Hash  (cost=10.00..10.00 rows=180 width=36)
                  (actual time=0.234..0.234 rows=4 loops=1)
              ->  Seq Scan on customers  (cost=0..10.00 rows=180 width=36)
                    Filter: (country = 'US')
                    Rows Removed by Filter: 2

Planning Time: 0.345 ms
Execution Time: 1.456 ms
*/

-- Reading the plan:
-- cost=startup..total: estimated cost units (not ms)
-- actual time=first_row..last_row: real milliseconds
-- rows: estimated vs actual (large discrepancy = stale statistics)
-- loops: how many times this node ran

-- Red flags:
-- Seq Scan on large table (millions of rows)
-- Hash Join with huge hash table (memory pressure)
-- rows estimate wildly wrong (run ANALYZE table_name)

-- Run ANALYZE to update statistics
ANALYZE customers;
ANALYZE orders;`,
      },
      {
        type: 'code',
        title: 'Common Performance Anti-Patterns',
        lang: 'sql',
        filename: 'anti-patterns.sql',
        code: `-- 1. Function on indexed column breaks index usage
-- ❌ No index on DATE_TRUNC(created_at)
SELECT * FROM orders WHERE DATE_TRUNC('day', created_at) = '2024-01-15';

-- ✅ Use range comparison instead
SELECT * FROM orders
WHERE created_at >= '2024-01-15'
  AND created_at <  '2024-01-16';

-- 2. Leading wildcard kills index
-- ❌ Can't use index on name for leading wildcard
SELECT * FROM customers WHERE name LIKE '%alice%';

-- ✅ Use full-text search instead
-- CREATE INDEX idx_customers_name_fts ON customers USING GIN(to_tsvector('english', name));
SELECT * FROM customers WHERE to_tsvector('english', name) @@ to_tsquery('alice');

-- 3. NOT IN with NULL causes issues
-- ❌ Returns 0 rows if subquery result contains any NULL
SELECT * FROM customers WHERE id NOT IN (SELECT customer_id FROM orders);
-- If any customer_id is NULL, the entire NOT IN returns false for every row

-- ✅ Use NOT EXISTS instead
SELECT * FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);

-- 4. SELECT * on wide tables
-- ❌ Reads all columns — wasteful, prevents covering index
SELECT * FROM orders WHERE status = 'pending';

-- ✅ Select only needed columns
SELECT id, customer_id, total FROM orders WHERE status = 'pending';

-- 5. N+1 query problem
-- ❌ In application code: query customers, then query orders for each
-- SELECT * FROM customers; -- 1 query
-- For each customer: SELECT * FROM orders WHERE customer_id = ? -- N queries

-- ✅ Single JOIN query
SELECT c.*, o.id AS order_id, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;`,
      },
      {
        type: 'code',
        title: 'Index Types: GIN, GiST, BRIN, Hash',
        lang: 'sql',
        filename: 'index-types.sql',
        code: `-- GIN (Generalized Inverted Index): for arrays, JSONB, full-text
-- Use when: searching inside arrays or JSON, full-text search

-- Array containment
CREATE INDEX idx_products_tags ON products USING GIN(tags);
SELECT * FROM products WHERE tags @> ARRAY['electronics']; -- uses GIN index

-- JSONB
CREATE INDEX idx_events_data ON events USING GIN(data);
SELECT * FROM events WHERE data @> '{"type": "click"}'; -- uses GIN index

-- Full-text search
CREATE INDEX idx_articles_fts ON articles USING GIN(to_tsvector('english', content));
SELECT * FROM articles WHERE to_tsvector('english', content) @@ to_tsquery('postgresql');

-- GiST: for geometric types, range types
CREATE INDEX idx_ranges ON bookings USING GIST(during); -- tsrange
SELECT * FROM bookings WHERE during @> NOW(); -- ranges overlapping now

-- BRIN (Block Range INdex): for huge, naturally ordered tables (timestamps, sequential IDs)
-- Tiny index — only stores min/max per block of 128 pages
CREATE INDEX idx_logs_created_brin ON logs USING BRIN(created_at);
-- Great for append-only tables (logs, events) — minimal overhead

-- Hash: fast equality only, no range queries
CREATE INDEX idx_sessions_token ON sessions USING HASH(token);
-- SELECT * FROM sessions WHERE token = 'abc123' — slightly faster than B-tree
-- Cannot: WHERE token > 'x' (no range support)

-- Check index usage and bloat
SELECT
    schemaname,
    tablename,
    indexname,
    idx_scan,   -- how many times used
    idx_tup_read,
    pg_size_pretty(pg_relation_size(indexrelid)) AS index_size
FROM pg_stat_user_indexes
ORDER BY idx_scan;
-- Indexes with 0 scans are unused — consider dropping them`,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'The Golden Rule of Indexing',
        content: `**Index for your queries, not your schema.**\n\nDon't add indexes because a column seems "important" or because it's a foreign key. Add indexes for queries that:\n1. Run frequently\n2. On large tables (generally 10,000+ rows)\n3. That currently scan too many rows\n\nUse EXPLAIN ANALYZE to confirm an index is actually used. Use pg_stat_user_indexes to find unused indexes and drop them — they just slow down writes for no benefit.`,
      },
      {
        type: 'quiz',
        question: 'You have a composite index on (status, created_at). Which query will use this index?',
        choices: [
          'WHERE created_at > \'2024-01-01\' — the second column is indexed so it works',
          'WHERE status = \'pending\' AND created_at > \'2024-01-01\' — matches the leftmost prefix (status first)',
          'ORDER BY created_at — the index can be scanned in order',
          'All of the above — composite indexes work for any column in the index',
        ],
        answer: 1,
        hint: 'Composite indexes follow the leftmost prefix rule. The optimizer can use the index if the query filters on the leftmost column(s) of the index.',
      },
      {
        type: 'exercise',
        title: 'Query Optimization Challenge',
        task: `You have a slow e-commerce analytics query. Optimize it:

Starting query (slow):
\`\`\`sql
SELECT
  c.name, c.email, c.country,
  COUNT(o.id) as orders,
  SUM(o.total) as revenue,
  MAX(o.created_at) as last_order
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE DATE_TRUNC('month', o.created_at) = '2024-01-01'
  AND c.country IN ('US', 'UK', 'CA')
  AND o.status != 'cancelled'
GROUP BY c.id, c.name, c.email, c.country
HAVING SUM(o.total) > 100
ORDER BY revenue DESC;
\`\`\`

Tasks:
1. Identify all performance issues in this query
2. Rewrite the WHERE clause to allow index usage
3. Design the optimal indexes for this query
4. Add a partial index for common status filtering
5. Use EXPLAIN ANALYZE to verify your indexes are used
6. Rewrite using a CTE to filter orders first before joining`,
        hint: 'Fix: DATE_TRUNC in WHERE → use range. The IN on country can use an index. LEFT JOIN should be INNER JOIN (WHERE o.status filters out NULLs anyway). Design covering index on orders(customer_id, status, created_at) INCLUDE(total).',
      },
    ],
  },
]
