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
		"content": `<style>.btjo531sz {
  fill: var(--svg-color--2156f2, #2156f2);
  d: path("M8.091 9.091V2.364h8.273C23.895 2.364 30 8.469 30 16s-6.105 13.636-13.636 13.636H2v-6.909h6.091v-6.818h6.636V9.091z");
}
</style><path class="btjo531sz"/>`,
		"fallback": "vscode-icons:file-type-devspace",
	});
}

export default Component;
