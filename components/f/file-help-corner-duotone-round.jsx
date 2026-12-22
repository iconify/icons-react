import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dw8zycb0c {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h4.293M13 3l6 6m-6-6v4a2 2 0 0 0 2 2h4m-3 7a2 2 0 1 1 2 2m0 3h.01");
}

.ft5dv1b6b {
  fill: none;
}

.jq-rf-bpj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9h-2.3l-.375.781a1.48 1.48 0 0 1-.746.722A6 6 0 0 0 12 15.936a3.8 3.8 0 0 0 .282 1.551l1.011 2.53V21H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4Zm-6-3a2.003 2.003 0 0 0 2 2h2l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="jq-rf-bpj"/><path class="dw8zycb0c"/></g>`,
		"fallback": "coolicons:file-help-corner-duotone-round",
	});
}

export default Component;
