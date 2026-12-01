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
		"content": `<style>.g_5wtabzj {
  fill: var(--svg-color--b100b8, #b100b8);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.lnbde-bvl {
  fill: var(--svg-color--47e054, #47e054);
  d: path("M17.9 11.9h6v6h-6zm6 6h6v1c0 7-3 11-11 11h-1v-6h1c3.5 0 5-1.5 5-5zm-12 0h6v6h-6z");
}
</style><path class="g_5wtabzj"/><path class="lnbde-bvl"/>`,
		"fallback": "vscode-icons:folder-type-junie",
	});
}

export default Component;
