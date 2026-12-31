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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.k9lveqbry {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.537 19H3V5h18v4.016M3 9h18M7 15h2.537M14 17a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}

.zgh38oc4f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 9.016h-3.583C17.348 9 17.277 9 17.206 9h-.411a4 4 0 0 0-3.018 1.621a1 1 0 0 1-.691.399a3.995 3.995 0 0 0-3.509 3.373l-.046 4.579V19H3V5h18Z");
}
</style><g class="ft5dv1b6b"><path class="zgh38oc4f"/><path class="k9lveqbry"/></g>`,
		"fallback": "coolicons:credit-card-settings-corner-duotone-sharp",
	});
}

export default Component;
