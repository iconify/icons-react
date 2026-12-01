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
		"content": `<style>.jf_-2ibmc {
  fill: var(--svg-color--00a23c, #00a23c);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.mtx_3cclm {
  fill: var(--svg-color--aaffa2, #aaffa2);
  d: path("M21.7 15.18a3.8 3.8 0 0 1 1.8 2.8a3.05 3.05 0 1 0-1.8-2.8m-2 6.3a3.1 3.1 0 1 0-3.1-3.1a3.1 3.1 0 0 0 3.1 3.1m1.3.2h-2.6a3.9 3.9 0 0 0-3.9 3.9v3.3l.2.1a16 16 0 0 0 5.4.9a9.6 9.6 0 0 0 4.7-.9l.2-.1v-3.2a4.15 4.15 0 0 0-4-4m5.1-3.2h-2.6a3.2 3.2 0 0 1-1.2 2.6a4.6 4.6 0 0 1 3.3 4.5v1a10 10 0 0 0 4.1-.9l.2-.1v-3.2a3.8 3.8 0 0 0-3.8-3.9m-11.8-.2a3 3 0 0 0 1.6-.5a3.7 3.7 0 0 1 1.4-2.4v-.2a3.1 3.1 0 0 0-6.2 0a3.27 3.27 0 0 0 3.2 3.1m2.7 2.9a4.2 4.2 0 0 1-1.2-2.6h-2.9a3.9 3.9 0 0 0-3.9 3.9v3.2l.2.1a16 16 0 0 0 4.4.8v-1a4.8 4.8 0 0 1 3.4-4.4");
}
</style><path class="jf_-2ibmc"/><path class="mtx_3cclm"/>`,
		"fallback": "vscode-icons:folder-type-public",
	});
}

export default Component;
