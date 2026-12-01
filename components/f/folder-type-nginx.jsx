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
		"content": `<style>.lb3z8rbbh {
  fill: var(--svg-color--55bf7b, #55bf7b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.oau8g3bdp {
  fill: var(--svg-color--fff, #fff);
  d: path("M15.23 15.25v8.14a1.1 1.1 0 0 0 .32.82a1.24 1.24 0 0 0 1.54.15a1.2 1.2 0 0 0 .52-.97v-5.9l5.38 6.43a2.1 2.1 0 0 0 1.96.58a1.2 1.2 0 0 0 .94-1.02v-8.31a1.19 1.19 0 0 0-2.37 0v5.98q-2.64-3.11-5.24-6.25a2.1 2.1 0 0 0-2-.79a1.2 1.2 0 0 0-1.05 1.14");
}

.pvfpv4ysi {
  fill: var(--svg-color--019639, #019639);
  d: path("M20.61 8.85h.05a8 8 0 0 1 .73.4l8.14 4.68a.6.6 0 0 1 .32.6v9.87a.6.6 0 0 1-.27.38l-8.66 4.98a.4.4 0 0 1-.5.03l-8.66-4.98a.5.5 0 0 1-.3-.5v-9.88a.5.5 0 0 1 .3-.5l8.13-4.68l.73-.4");
}
</style><path class="lb3z8rbbh"/><path class="pvfpv4ysi"/><path class="oau8g3bdp"/>`,
		"fallback": "vscode-icons:folder-type-nginx",
	});
}

export default Component;
