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
		"content": `<style>.mnbraz08z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.888 33.75c-.293.507-16.303 9.75-16.888 9.75S7.405 34.257 7.113 33.75s-.293-18.993 0-19.5C7.405 13.743 23.415 4.5 24 4.5s16.595 9.244 16.888 9.75c.292.507.292 18.993 0 19.5M11.32 24h25.363M17.66 13.018l12.682 21.964m0-21.964L17.661 34.982");
}
</style><path class="mnbraz08z"/>`,
		"fallback": "arcticons:regex-crossword-alt",
	});
}

export default Component;
