# VOCO siseveebi Playwright testid

Playwrighti testid VOCO siseveebi (https://siseveeb.voco.ee) ja autentimisteenuse jaoks.

## Seadistamine

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

Täida `.env` oma andmetega (ülesanne 1):

- `VOCO_USER` – siseveebi kasutajatunnus
- `VOCO_PASSWORD` – parool
- `VOCO_GROUP` – oma õpperühm (nt `VSO24`, `ITA25`)

## Testide käivitamine

```bash
npm test
```

Ainult üks fail:

```bash
npx playwright test tests/02-opetaja-tunniplaan.spec.js
```

Pildid salvestatakse kausta `screenshots/`.

## Ülesanded

| Fail | Ülesanne |
|------|----------|
| `tests/01-minu-tunniplaan.spec.js` | Logi sisse, ava oma rühma tunniplaan, tee screenshot |
| `tests/02-opetaja-tunniplaan.spec.js` | Õpetajate plaanid + `test.each()` (Aly Valvas, Maret Vaabel, Max Frolov) |
| `tests/03-locators.spec.js` | `getByRole`, `getByText`, `getByTestId` |
| `tests/04-lehe-laadimisaeg.spec.js` | `performance.now()` ja CDP `Performance.getMetrics` |
| `tests/05-vale-parool.spec.js` | Vale parool ja veateade „Sisselogimine ebaõnnestus” |

Test 1 jäetakse vahele, kui `.env` puudub. Ülejäänud testid töötavad ilma sisselogimiseta.
