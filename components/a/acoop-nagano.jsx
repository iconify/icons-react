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
		"content": `<style>.iqu4w_b4b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M43.5 8.75c-14.102 14.102-17.42 2.69-39 27.5c0-2.279 5.55-8.802 10.25-12c2.833-10.576 14.325-7.171 28.75-15.5");
}

.qi2txw7bq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m42.75 39.25l-7-11c-2.231-3.864-3.158-4.177-2-8.5c-2.91 5.041-10.606 6.83-16.531 8.11c-1.617.348-3.69 1.523-4.58 2.92l-5.39 8.47h6.5l7-11l7 11z");
}
</style><path class="iqu4w_b4b"/><path class="qi2txw7bq"/>`,
		"fallback": "arcticons:acoop-nagano",
	});
}

export default Component;
