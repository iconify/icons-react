import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dzav3hbtt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.493 7.494c1.098 1.737.43 3.949-1.493 4.94l-11.96 6.17c-.317.163-.512.466-.512.795v9.685c0 .33.194.633.512.795l9.46 4.881c.318.163.696.163 1.014 0l9.46-4.88a.9.9 0 0 0 .512-.796v-6.023l-8.508 4.334c-1.928.983-4.374.368-5.463-1.374c-1.09-1.74-.408-3.95 1.522-4.933l12.17-6.2c3.708-1.89 8.296.53 8.296 4.374v10.56c0 2.473-1.467 4.756-3.845 5.984l-10.87 5.607a8.35 8.35 0 0 1-7.575 0l-10.87-5.606c-2.378-1.228-3.846-3.51-3.846-5.984v-11.15c0-2.473 1.468-4.757 3.846-5.983l12.66-6.534c1.923-.991 4.372-.388 5.472 1.347z");
}
</style><path class="dzav3hbtt"/>`,
		"fallback": "arcticons:gitpod",
	});
}

export default Component;
