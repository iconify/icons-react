import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":12,"height":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.tue1iz2ww {
  fill: currentColor;
  d: path("M2.25 9a.75.75 0 0 1 .75.75v.5a.75.75 0 0 1-1.5 0v-.5A.75.75 0 0 1 2.25 9m2.5-2a.75.75 0 0 1 .75.75v2.5a.75.75 0 0 1-1.5 0v-2.5A.75.75 0 0 1 4.75 7m2.5 1a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 7.25 8m2.5-2a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 9.75 6m.5-5a.75.75 0 0 1 .75.75V4a.75.75 0 0 1-1.5 0v-.44L7.03 6.03a.75.75 0 0 1-1.06 0L5 5.06L2.78 7.28a.75.75 0 1 1-1.06-1.06l2.75-2.75c.3-.275.761-.3 1.06 0l.97.97L8.44 2.5H8A.75.75 0 0 1 8 1z");
}
</style><path class="tue1iz2ww"/>`,
		"fallback": "fluent:arrow-trending-lines-12-filled",
	});
}

export default Component;
