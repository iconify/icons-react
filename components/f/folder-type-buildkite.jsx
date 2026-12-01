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
		"content": `<style>.eq436ed5y {
  fill: var(--svg-color--30f2a2, #30f2a2);
  d: path("m5.9 13.9l8 3.92v8l-8-3.92Zm16.08 0l7.92 3.92l-7.92 4.08Z");
}

.kfaetpt7y {
  fill: var(--svg-color--14cc80, #14cc80);
  d: path("m21.98 13.9l-8.08 3.92v8l8.08-3.92Zm7.92 3.92l-7.92 4.08v8l7.92-4.08Z");
}

.m7_rh8bwd {
  fill: var(--svg-color--55bf91, #55bf91);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}
</style><path class="m7_rh8bwd"/><path class="eq436ed5y"/><path class="kfaetpt7y"/>`,
		"fallback": "vscode-icons:folder-type-buildkite",
	});
}

export default Component;
