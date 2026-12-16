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
		"content": `<style>.mh1wujlxi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.855 5.5v1.972h12.27V5.5zm21.58 0v1.972h12.71V5.5zM6.855 9.662v1.972h12.27V9.662zm21.58 0v1.972h12.71V9.662zm-21.58 4.052v1.972h12.27v-1.972zm21.58 0v1.972h12.71v-1.972zm-21.58 9.112c0 6.79.022 7.075.767 9.298c.8 2.421 1.873 4.173 3.55 5.848c2.936 2.913 6.738 4.348 11.95 4.512c5.982.187 10.53-1.314 13.75-4.556c1.654-1.665 2.892-3.757 3.604-6.089c.647-2.103.669-2.453.669-9.046v-4.98l-12.65.054s-.055-1.01-.055 7.675c0 9.922-1.662 11.7-4.871 11.7s-4.482-1.706-4.42-11.96c.051-8.48-.033-7.478-.033-7.478H6.856v5.014z");
}
</style><path class="mh1wujlxi"/>`,
		"fallback": "arcticons:unix",
	});
}

export default Component;
