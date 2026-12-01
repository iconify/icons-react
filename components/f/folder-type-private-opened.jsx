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
		"content": `<style>.d8m0cdbeg {
  fill: var(--svg-color--d80027, #d80027);
  d: path("M19.4 8.9a10.5 10.5 0 1 0 10.5 10.5A10.5 10.5 0 0 0 19.4 8.9m0 18.4A7.8 7.8 0 0 1 13 14.9l11 11a8.6 8.6 0 0 1-4.6 1.4m6.4-3.3l-11-11a7.96 7.96 0 0 1 11 1.8a7.8 7.8 0 0 1 0 9.2");
}

.npfw-ob4u {
  fill: var(--svg-color--a76571, #a76571);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.q-pgl_b7n {
  fill: var(--svg-color--a76571, #a76571);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="npfw-ob4u"/><path class="q-pgl_b7n"/><path class="d8m0cdbeg"/>`,
		"fallback": "vscode-icons:folder-type-private-opened",
	});
}

export default Component;
