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
		"content": `<style>.byszo685b {
  fill: var(--svg-color--34d399, #34d399);
  d: path("M15.3 12.97L27.35 12a.33.33 0 0 1 .34.3l1.27 15.77a.3.3 0 0 1-.3.35l-12.04.97a.3.3 0 0 1-.35-.3L15 13.32a.32.32 0 0 1 .3-.36");
}

.g8sw6h0fe {
  fill: var(--svg-color--a3aeff, #a3aeff);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.kvjia7ctr {
  fill: var(--svg-color--a3aeff, #a3aeff);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.mp_klnb_i {
  fill: var(--svg-color--b4fae2, #b4fae2);
  stroke: var(--svg-color--b4fae2, #b4fae2);
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--0-34px, 0.34px);
  d: path("m26.17 24.72l-1.57-7.26l-3.33 2.52zm-3.47-3.35l-4.9-4.75l1.56 7.27z");
}
</style><path class="g8sw6h0fe"/><path class="kvjia7ctr"/><path class="byszo685b"/><path class="mp_klnb_i"/>`,
		"fallback": "vscode-icons:folder-type-histoire-opened",
	});
}

export default Component;
