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
		"content": `<style>.yx4loacik {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.408 18.714h7.003m-6.334 10.572l2.833-10.572m6.262 7.07h-4.684m-2.098 3.502l6.334-10.572l.67 10.572M30.927 24h3.446m.423 5.286H29.51l2.833-10.572h5.286m-12.818 0L21.98 29.286m.985-3.682l7.519-6.854m-2.823 10.536L24.725 24M9.69 31.929h7.003M16.024 42.5l-2.833-10.571m10.051 7.069h-4.684m-.222 3.502l.67-10.572L25.34 42.5m7.701-5.286h3.446m3.256 5.286h-5.286l-2.832-10.571h5.285m-12.817 0L26.926 42.5m-.986-3.682l3.845-6.854M32.608 42.5l-5.77-5.286M9.69 5.5h7.003m-.669 10.572L13.191 5.5m10.051 7.07h-4.684m-.222 3.501l.67-10.571l6.334 10.57m7.701-5.284h3.446m3.256 5.286h-5.286L31.625 5.5h5.285m-12.817 0l2.833 10.572m-.986-3.682l3.845-6.854m2.823 10.536l-5.77-5.286");
}
</style><path class="yx4loacik"/>`,
		"fallback": "arcticons:take-take-take",
	});
}

export default Component;
