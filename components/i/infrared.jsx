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
		"content": `<style>.req-gxbqo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.995 16.51v17.4c0 1.08.363 1.8 1.09 2.18l15.3 8.29q1.09.436 1.09-.874v-17.4c0-1.08-.363-1.8-1.09-2.18l-15.3-8.29q-1.09-.436-1.09.873m38.01.001v17.4c0 1.08-.363 1.8-1.09 2.18l-15.3 8.29q-1.09.436-1.09-.874v-17.4c0-1.08.363-1.8 1.09-2.18l15.3-8.29q1.09-.436 1.09.873M7.545 13.01l15 7.86c.872.436 1.74.436 2.62 0l15-7.86q.654-.657 0-1.31l-15-7.86c-.872-.438-1.74-.438-2.62 0l-15 7.86q-.654.653 0 1.31");
}
</style><path class="req-gxbqo"/>`,
		"fallback": "arcticons:infrared",
	});
}

export default Component;
