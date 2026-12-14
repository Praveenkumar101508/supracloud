# supracloud.co.uk

The website of SupraCloud Limited (company number 17614068): one page about our products
(IRA CARE, IRA and Matchr), how we build, our team and how to contact us, plus a privacy notice.

Every fact the site states is in `lib/site.ts`. The test in
`__tests__/content/no-fabricated-claims.test.ts` fails if any untrue or retired claim comes back.

## Run it

```bash
npm ci
npm run dev
```

## Check it

```bash
npm test
npx tsc --noEmit
npm run build
```

Pushes to `main` deploy to production through the Vercel GitHub integration.
