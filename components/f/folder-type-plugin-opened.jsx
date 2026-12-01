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
		"content": `<style>.jmw_wsa_y {
  fill: var(--svg-color--ffd69b, #ffd69b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.k81rdfhti {
  fill: var(--svg-color--ffd69b, #ffd69b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.rbg4960bm {
  fill: var(--svg-color--e76a00, #e76a00);
  d: path("M18.9 11.4v1.5h-4a2 2 0 0 0-2 2v4h-1.5a2.5 2.5 0 0 0 0 5h1.5v4a2 2 0 0 0 2 2h3.8v-1.5a2.7 2.7 0 0 1 5.4 0v1.5h3.8a2 2 0 0 0 2-2v-3.8h-1.5a2.7 2.7 0 0 1 0-5.4h1.5v-3.8a2 2 0 0 0-2-2h-4v-1.5a2.5 2.5 0 0 0-5 0");
}
</style><path class="k81rdfhti"/><path class="jmw_wsa_y"/><path class="rbg4960bm"/>`,
		"fallback": "vscode-icons:folder-type-plugin-opened",
	});
}

export default Component;
