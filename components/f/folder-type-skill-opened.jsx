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
		"content": `<style>.bu8jqdb_x {
  d: path("m20.81 8.9l9.09 5.25v10.5l-9.09 5.25l-9.09-5.25v-10.5z");
}

.ksm7nkdtv {
  stroke: var(--svg-color--000, #000);
  stroke-width: var(--svg-stroke-width--2-03px, 2.03px);
  d: path("m20.81 12.63l5.86 3.38v6.78l-5.86 3.38l-5.87-3.38v-6.78z");
}

.rlchu4bbo {
  fill: var(--svg-color--dedede, #dedede);
}

.swxevybtu {
  fill: var(--svg-color--c6c6c6, #c6c6c6);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.u4g-if9_q {
  fill: var(--svg-color--c6c6c6, #c6c6c6);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="swxevybtu"/><path class="u4g-if9_q"/><g class="rlchu4bbo"><path class="bu8jqdb_x"/><path class="ksm7nkdtv"/></g>`,
		"fallback": "vscode-icons:folder-type-skill-opened",
	});
}

export default Component;
