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
		"content": `<style>.cb7__hbyb {
  fill: var(--svg-color--34756b, #34756b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.gh266k_1q {
  fill: var(--svg-color--5fc1b3, #5fc1b3);
}

.grh5nqbkh {
  d: path("M26.42 20.8h-6.68a.75.75 0 0 1-.75-.74v-1.07h7.43a.75.75 0 0 1 .75.75v.32a.75.75 0 0 1-.75.75");
}

.sv4-mfbsz {
  d: path("M20.8 20.8h-1.06a.75.75 0 0 1-.75-.74v-6.68a.75.75 0 0 1 .75-.75h.32a.75.75 0 0 1 .75.75Z");
}

.x--ikdbph {
  d: path("M19.9 29.9a10 10 0 1 1 10-10a10 10 0 0 1-10 10m0-18.18a8.18 8.18 0 1 0 8.18 8.18a8.2 8.2 0 0 0-8.18-8.18");
}
</style><path class="cb7__hbyb"/><g class="gh266k_1q"><path class="x--ikdbph"/><path class="sv4-mfbsz"/><path class="grh5nqbkh"/></g>`,
		"fallback": "vscode-icons:folder-type-temp",
	});
}

export default Component;
