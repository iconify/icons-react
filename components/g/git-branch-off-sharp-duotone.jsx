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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ktkuo0bsy {
  d: path("M22.2929 1.7071L1.7071 22.2929");
}

.pja4ry4fx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.1389 18.9693C14.6165 20.6354 16.258 22 18 22C20.0711 22 22 20.0711 22 18C22 15.9289 20.0711 14 18 14C16.2809 14 14.6597 15.329 14.1584 16.9651C13.1902 16.8828 12.3615 16.659 11.6421 16.339C10.7224 15.93 9.9768 15.3609 9.363 14.6947L7.8922 16.0501C8.6706 16.8947 9.6443 17.6394 10.8294 18.1665C11.7959 18.5963 12.8999 18.8795 14.1389 18.9693ZM2 6C2 7.7313 3.3479 9.3633 5 9.8521L5 13.3431L7 13.3431L7 12.8579L7.894 12.449C7.4801 11.5438 7.2269 10.6139 7.0973 9.8219C8.7047 9.2989 10 7.6972 10 6C10 3.9289 8.0711 2 6 2C3.9289 2 2 3.9289 2 6ZM5 18L5 22L7 22L7 18Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="pja4ry4fx"/><path class="ktkuo0bsy"/></g>`,
		"fallback": "keyline-icons:git-branch-off-sharp-duotone",
	});
}

export default Component;
