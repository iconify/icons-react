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
		"content": `<style>.e3z2ypldr {
  fill: var(--svg-color--ac304f, #ac304f);
  fill-rule: evenodd;
  d: path("M28.89 22.38a6.29 6.29 0 1 1-12.58 0a6.29 6.29 0 0 1 12.58 0m-4.2-1.22l2.1-1.22l-4.19-2.45l-4.19 2.44v4.89l2.1 1.22V23.6l2.1 1.22v2.45l4.18-2.45l-2.1-1.23l-2.09 1.23v-2.44l-2.1-1.22l2.1-1.22z");
}

.mxnn82bmg {
  fill: var(--svg-color--e5e5e5, #e5e5e5);
  d: path("M22.6 29.37a6.99 6.99 0 1 0 0-13.97a6.99 6.99 0 0 0 0 13.97");
}

.zjv8xab3g {
  fill: var(--svg-color--8b1835, #8b1835);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}
</style><path class="zjv8xab3g"/><path class="mxnn82bmg"/><path clip-rule="evenodd" class="e3z2ypldr"/>`,
		"fallback": "vscode-icons:folder-type-frontcommerce",
	});
}

export default Component;
