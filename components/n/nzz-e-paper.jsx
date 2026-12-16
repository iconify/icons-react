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
		"content": `<style>.nvbjdusev {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.621 16.362h5.832l-5.832 8.803h5.832l.542-1.943m1.784-5.513l.625-2.245m-.222.898h5.833l-5.833 8.803h5.833l.542-1.943M12.34 25.165v-8.803l5.832 8.803v-8.803m-.897 0h1.795m-7.627 8.803h1.795m-1.795-8.803h.897m5.642 16.568v-4.76h1.558c.881 0 1.595.715 1.595 1.598s-.714 1.599-1.595 1.599h-1.558m-6.539-.818h1.552m.828 2.38h-2.38V28.17h2.38m.895 2.379h1.485m19.164.417c0-.657.533-1.19 1.19-1.19m-1.19 0v3.153M25.022 31.74a1.19 1.19 0 0 1-2.38 0v-.774a1.19 1.19 0 1 1 2.38 0m0 1.963v-3.153m7.95 2.979a1.19 1.19 0 0 1-1.81-1.015v-.774a1.19 1.19 0 1 1 2.38 0v.387h-2.38m-4.29.387a1.19 1.19 0 1 0 2.38 0v-.774a1.19 1.19 0 1 0-2.38 0m0-1.19v4.759");
}

.wv_tjlbgf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4m11.717 12.209l.625-2.245");
}
</style><path class="wv_tjlbgf"/><path class="nvbjdusev"/>`,
		"fallback": "arcticons:nzz-e-paper",
	});
}

export default Component;
