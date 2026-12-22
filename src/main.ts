import express, { Request, Response } from 'express';
import pgp from 'pg-promise';

async function main() {
    const app = express();
    app.use(express.json());
    const accounts: any = [];

    const connection = pgp()("postgres://postgres:123456@localhost:5432/app");

    app.post("/signup", async (req: Request, res: Response) => {
        const accountId = crypto.randomUUID();
        const account = {
            accountId,
            name: req.body.name,
            email: req.body.email,
            document: req.body.document,
            password: req.body.password
        };


        await connection.query("insert into ccca.account (account_id, name, email, document, password) values ($1, $2, $3, $4, $5)",
            [account.accountId, account.name, account.email, account.document, account.password]
        )

        res.json({
            accountId: account.accountId,
        })

    });

    app.get("/accounts/:accountId", async (req: Request, res: Response) => {
        //const account = accounts.find((account: any) => account.accountId === req.params.accountId);
        const [account] = await connection.query("select * from ccca.account where account_id = $1", [req.params.accountId]);
        if (!account) return res.status(404).json({ message: "Conta não encontrada" });
        res.json({
            accountId: account.account_id,
            name: account.name,
            email: account.email,
            document: account.document
        });
    });

    app.listen(3000);
}


function validateName(name: string) {
    if (!name || !name.trim().includes(" ")) return false;   
    if (name.trim().length < 3) return false;

    return true;
}
main();