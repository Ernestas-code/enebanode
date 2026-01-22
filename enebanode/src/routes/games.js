const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const router = express.Router();
const db = new sqlite3.Database("./db/database.sqlite");

router.get("/", (req, res) => {
    const search = req.query.search;

    let sql = `
        SELECT
            id,
            title,
            platform,
            region,
            price,
            old_price,
            image,
            cashback
        FROM games
    `;

    const params = [];

    if (search) {
        sql += " WHERE title LIKE ?";
        params.push(`%${search}%`);
    }

    db.all(sql, params, (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Database error" });
        }
        const result = rows.map((game) => {
            const discountPercent =
                game.old_price
                    ? Math.round(
                        ((game.old_price - game.price) / game.old_price) * 100
                    )
                    : null;

            return {
                ...game,
                currency: "EUR",
                discount_percent: discountPercent,
            };
        });

        res.json(result);
    });
});

module.exports = router;
