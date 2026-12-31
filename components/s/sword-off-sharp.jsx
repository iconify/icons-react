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
		"content": `<style>.tti9dxbbc {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.7678 13.7678L8.2678 19.2678L4.7322 15.7322L10.2322 10.2322M12.0607 8.4038L15.9874 4.4771L21.0005 2.9995L19.5229 8.0126L15.5962 11.9393M2.7071 13.7071L10.2929 21.2929M6.5 17.5L2.7071 21.2929M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="tti9dxbbc"/>`,
		"fallback": "keyline-icons:sword-off-sharp",
	});
}

export default Component;
