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
		"content": `<style>.hmzt5gfqw {
  fill: none;
  stroke: currentColor;
  d: path("M38.966 16.592q7.073 16.164 0 20.276c-7.07 4.1-25.501 5.356-30.814-.958c-3.54-4.206-3.54-10.642 0-19.318c3.6-5.928 8.71-8.887 15.332-8.887c6.63 0 11.793 2.968 15.48 8.887z");
}

.j0_mq2bev {
  fill: none;
  stroke: currentColor;
  d: path("M33.978 19.06q4.716 10.778 0 13.518c-4.713 2.734-17.001 3.57-20.542-.638q-3.54-4.206 0-12.88q3.6-5.925 10.22-5.924c4.42 0 7.863 1.979 10.322 5.925Z");
}

.u0nzc7s4l {
  fill: none;
  stroke: currentColor;
  d: path("M28.989 21.53c2.26 5.166 1.096 6.122 0 6.76c-2.356 1.366-7.607 1.218-10.271-.32c-1.396-.806-1.836-1.938 0-6.44q1.8-2.962 5.11-2.961q3.316.001 5.161 2.962Z");
}
</style><path class="j0_mq2bev"/><path class="hmzt5gfqw"/><path class="u0nzc7s4l"/>`,
		"fallback": "arcticons:uptime-kuma",
	});
}

export default Component;
