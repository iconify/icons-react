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
		"content": `<style>.lbmlutbnu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.7071 7.2929L11.7071 11.2929C12.0976 11.6834 12.0976 12.3166 11.7071 12.7071L7.7071 16.7071C7.3166 17.0976 6.6834 17.0976 6.2929 16.7071L2.2929 12.7071C1.9024 12.3166 1.9024 11.6834 2.2929 11.2929L6.2929 7.2929C6.6834 6.9024 7.3166 6.9024 7.7071 7.2929ZM12 12L22 12");
}
</style><path class="lbmlutbnu"/>`,
		"fallback": "keyline-icons:line-diamond-left-horizontal",
	});
}

export default Component;
