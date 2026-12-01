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
		"content": `<style>.aqcern__u {
  fill: var(--svg-color--fff, #fff);
  d: path("m16.52 11.2l2.42 2.42a1.6 1.6 0 0 1 2.03 2.05L23.3 18a1.6 1.6 0 1 1-.96.9l-2.18-2.17v5.71a1.6 1.6 0 1 1-1.32-.04v-5.77a1.6 1.6 0 0 1-.87-2.1l-2.38-2.39");
}

.b685eq6jr {
  fill: var(--svg-color--dd4c35, #dd4c35);
  d: path("M29.5 18.47L20.34 9.3a1.35 1.35 0 0 0-1.91 0l-1.9 1.9l2.41 2.42a1.6 1.6 0 0 1 2.04 2.05L23.3 18a1.6 1.6 0 1 1-.96.9l-2.18-2.17v5.71a1.6 1.6 0 1 1-1.32-.04v-5.77a1.6 1.6 0 0 1-.87-2.1l-2.38-2.39l-6.29 6.29a1.35 1.35 0 0 0 0 1.9l9.17 9.17a1.35 1.35 0 0 0 1.91 0l9.12-9.12a1.35 1.35 0 0 0 0-1.91");
}

.q6w07mpfu {
  fill: var(--svg-color--bf5e55, #bf5e55);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}
</style><path class="q6w07mpfu"/><path class="b685eq6jr"/><path class="aqcern__u"/>`,
		"fallback": "vscode-icons:folder-type-git",
	});
}

export default Component;
