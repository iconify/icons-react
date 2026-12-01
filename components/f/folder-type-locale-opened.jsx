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
		"content": `<style>.alm3k6pze {
  fill: var(--svg-color--fff, #fff);
  d: path("M20.1 13.07h8.35a1.4 1.4 0 0 1 1.4 1.37v8.42Z");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.cmqq6y97k {
  fill: var(--svg-color--f2f2f2, #f2f2f2);
  d: path("m12.64 17.7l1.37-3.54h1.32l.22.55l1 2.6l.98 2.57l.27.7h-1.16l-.5-1.52H13.2l-.5 1.52h-1.16l1.1-2.87m.89.5h2.28l-1.14-3.01z");
}

.lwb_meble {
  fill: var(--svg-color--4f8bf5, #4f8bf5);
  d: path("M10.25 8.85a1.4 1.4 0 0 0-1.4 1.4v14.24a1.4 1.4 0 0 0 1.4 1.4h13.63L18.41 8.85Z");
}

.mb0rgtbtd {
  fill: var(--svg-color--d9d9d9, #d9d9d9);
  d: path("M28.45 29.85a1.4 1.4 0 0 0 1.4-1.38V14.44a1.4 1.4 0 0 0-1.4-1.37H14.82l5.47 16.78Z");
}

.mukxo8vuo {
  fill: var(--svg-color--7b87db, #7b87db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.o_2b1abyu {
  fill: var(--svg-color--4352b8, #4352b8);
  d: path("m23.88 25.89l-3.57 3.96l-1.3-3.96z");
}

.u86hpeb1e {
  fill: var(--svg-color--7b87db, #7b87db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.vyg_vubzo {
  fill: var(--svg-color--617d8b, #617d8b);
  d: path("M28.52 18.88v-.82h-3.95v-1.33h-1.29v1.33h-2.52v.82h5.02a7 7 0 0 1-1.44 2.53c-1.02-1.21-1.03-1.6-1.03-1.6h-1.06s.04.59 1.48 2.27a10 10 0 0 1-.82.76l.33 1.03s.5-.43 1.11-1.09a46 46 0 0 0 2.46 2.45l.68-.67c-1.12-1-1.93-1.8-2.53-2.45a7.5 7.5 0 0 0 1.79-3.23z");
}
</style><path class="u86hpeb1e"/><path class="mukxo8vuo"/><path class="mb0rgtbtd"/><path class="o_2b1abyu"/><path class="vyg_vubzo"/><path class="lwb_meble"/><path class="alm3k6pze"/><path class="cmqq6y97k"/>`,
		"fallback": "vscode-icons:folder-type-locale-opened",
	});
}

export default Component;
