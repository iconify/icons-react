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
		"content": `<style>.kicf701bd {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 2L12 2C6.4771 2 2 6.4772 2 12C2 17.5229 6.4771 22 12 22C17.5228 22 22 17.5229 22 12L22 11M12 18.5L12 12L8.4855 6.1425M15 2L22 2L16 8L23 8");
}
</style><path class="kicf701bd"/>`,
		"fallback": "keyline-icons:clock-z-sharp",
	});
}

export default Component;
