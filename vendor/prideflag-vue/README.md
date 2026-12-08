# @prideflag/vue (vendored)

Built copy of `packages/vue` from the prideflag repository, so the card builds without that
repository next to it. Built from commit 1872a3c.

To update, build prideflag (`pnpm build`), then from the card:

```sh
cp ../prideflag/packages/vue/dist/index.mjs vendor/prideflag-vue/
rm -rf vendor/prideflag-vue/types && cp -r ../prideflag/packages/vue/dist/types vendor/prideflag-vue/
```

Then bump the commit above.
