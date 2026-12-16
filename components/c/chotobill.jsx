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
		"content": `<style>.i32cyl1fl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.2 26.4q-5.4 5.4-10.87 14.05M31.5 8.1q.8 2.1 2.9 2.9q-2.1.8-2.9 2.9q-.8-2.1-2.9-2.9q2.1-.8 2.9-2.9");
}

.xcuxv3b8h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.9 4.5h10.3a.8.8 0 0 1 .8.8v10.3L27.2 26.4c-2.2 2.2.3 9.8 10.8 11.8c-2.8 3.2-7.2 5.3-12.3 5.3c-8.9 0-15.7-7-15.7-16.1c0-4.4 2.2-8.2 5.8-11.8z");
}
</style><path class="xcuxv3b8h"/><path class="i32cyl1fl"/>`,
		"fallback": "arcticons:chotobill",
	});
}

export default Component;
