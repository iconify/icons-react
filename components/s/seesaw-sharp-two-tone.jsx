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
		"content": `<style>.eo18babkb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18.8747 18.5153L12.8747 7.6869C12.6985 7.3689 12.3636 7.1716 12 7.1716C11.6364 7.1716 11.3015 7.3689 11.1253 7.6869L5.1253 18.5153C4.9537 18.8251 4.9587 19.2025 5.1384 19.5076C5.3182 19.8127 5.6459 20 6 20L18 20C18.3541 20 18.6818 19.8127 18.8616 19.5076C19.0413 19.2025 19.0463 18.8251 18.8747 18.5153Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xm_m_6mir {
  d: path("M1.2873 11.3854L2 11.1716L22 5.1716L22.7117 4.9581M12 8.1716L18 19L6 19Z");
}
</style><g class="gp_8x1bzb"><path class="eo18babkb"/><path class="xm_m_6mir"/></g>`,
		"fallback": "keyline-icons:seesaw-sharp-two-tone",
	});
}

export default Component;
