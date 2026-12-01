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
		"content": `<style>.lnbde-bvl {
  fill: var(--svg-color--47e054, #47e054);
  d: path("M17.9 11.9h6v6h-6zm6 6h6v1c0 7-3 11-11 11h-1v-6h1c3.5 0 5-1.5 5-5zm-12 0h6v6h-6z");
}

.tdg0r2bod {
  fill: var(--svg-color--f805ff, #f805ff);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.x_hexfz6e {
  fill: var(--svg-color--f805ff, #f805ff);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="tdg0r2bod"/><path class="x_hexfz6e"/><path class="lnbde-bvl"/>`,
		"fallback": "vscode-icons:folder-type-junie-opened",
	});
}

export default Component;
