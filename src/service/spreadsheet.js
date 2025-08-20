import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import { credentials } from '../../credentials-account-service-unileao.json' assert { type: "json" };

async function serviceAccountAuth() {
    const serviceAccountAuth = new JWT({
        email: credentials.client_email,
        key: credentials.private_key,
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    await serviceAccountAuth.authorize();
    return serviceAccountAuth;
}

export async function planilha(sheetId) {
    // const serviceAccountAuth = new JWT({
    //     email: credentials.client_email,
    //     key: credentials.private_key.replace(/\\n/g, '\n'),
    //     scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    // });

    const doc = new GoogleSpreadsheet('11_5zzrGUz3EG7GkRUFbc-rq9CyJg9omMGbKrq9wkU10', serviceAccountAuth);
    await doc.loadInfo();

    // console.log(doc.title)

    // await doc.updateProperties({ title: 'TREINAMENTO - Alterado by: Jefferson' })

    const sheet = doc.sheetsByIndex[0];

    const rows = await sheet.getRows()
    const cabecalho = rows[0]._worksheet.headerValues;

    const data = [cabecalho]

    for (let i = 0; i < 1; i++) {
        // console.log(rows[i]._rawData)
        console.log("antes:", data)
        data.push(rows[i]._rawData)
        console.log("depois:", data)
    }

    // console.log(data)
    // console.log(sheet)

    // const newSheet = await doc.addSheet({ title: 'Jefferson' });
    // console.log(credentials.private_key)
}