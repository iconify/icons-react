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

.lrkq4gckl {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.882 3.882Q11.44 3.478 12 3q3.5 3 7 3a1 1 0 0 1 1 1v3c0 .958-.106 1.855-.305 2.695m-1.952 4.048C16.3 18.59 14.279 19.987 12 21c-4.5-2-8-5.5-8-11V7a1 1 0 0 1 1-1q.9 0 1.801-.199M3 2l19 19");
}

.wzt4pac_n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19.695 12.695l-8.813-8.813Q11.46 3.465 12 3c1.964 1.682 4.352 2.998 7 3a1 1 0 0 1 1 1v3a11.6 11.6 0 0 1-.305 2.695M12 21c-4.676-2.082-7.994-5.653-8-11V7a1 1 0 0 1 1-1c.606 0 1.21-.068 1.801-.199l10.942 10.942C16.254 18.648 14.192 20.025 12 21");
}
</style><g class="ft5dv1b6b"><path class="wzt4pac_n"/><path class="lrkq4gckl"/></g>`,
		"fallback": "coolicons:shield-off-duotone-round",
	});
}

export default Component;
