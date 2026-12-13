import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.es7u8fphj {
  fill: var(--svg-color--388ee9, #388ee9);
  d: path("M25.55 21.99a6.14 6.14 0 0 0 4.43-5.86A6.14 6.14 0 0 0 23.87 10H12.69v2.33a6.2 6.2 0 0 1 6.17 1.73s5.71-.49 6.5 3.23c0 0-5.41-2.29-8.38 1.96c-.72 1.01-.9 2.21-1.32 3.71c-.83 2.79-1.28 4.86-2.36 7.04h3.9l1.4-6.5h2.17l3.84 6.5h4.96l-4.59-7.74l.49-.27z");
}

.tyy64fbjx {
  fill: var(--svg-color--388ee9, #388ee9);
  d: path("m17.02 14.44l-2.45-.34l.04.26c.07.56.53.98 1.09 1.02h.04c.64.07 1.2-.34 1.28-.94");
}

.y55wc_bgs {
  fill: var(--svg-color--2e5782, #2e5782);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 4.2h-8.2l1.1-2.1h7.1z");
}
</style><path class="y55wc_bgs"/><path class="st0 tyy64fbjx"/><path class="es7u8fphj st0"/>`,
		"fallback": "vscode-icons:folder-type-ravendb",
	});
}

export default Component;
