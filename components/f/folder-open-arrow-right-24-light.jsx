import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.lez2_t7fb {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11M8.095 3c.581 0 1.14.225 1.56.628l1.801 1.732a.5.5 0 0 0 .347.14h4.947A3.25 3.25 0 0 1 20 8.75v.26c2.243.174 3.629 2.55 2.694 4.584a6.5 6.5 0 0 0-.761-.847c.31-1.348-.7-2.747-2.196-2.747H8.583a2.5 2.5 0 0 0-2.165 1.25l-3.104 5.375C2.45 18.125 3.531 20 5.263 20h6.236q.22.526.525 1H5.263c-1.988 0-3.382-1.71-3.243-3.5H2V6.25A3.25 3.25 0 0 1 5.25 3zm9.759 11.147a.5.5 0 1 0-.707.707L19.293 17H14.5a.5.5 0 0 0 0 1h4.793l-2.146 2.146a.5.5 0 1 0 .707.707l3-3a.5.5 0 0 0 0-.707zM5.25 4A2.25 2.25 0 0 0 3 6.25v8.919l2.552-4.419A3.5 3.5 0 0 1 8.583 9H19v-.25a2.25 2.25 0 0 0-2.25-2.25h-4.947a1.5 1.5 0 0 1-1.04-.419L8.962 4.35A1.25 1.25 0 0 0 8.095 4z");
}
</style><path class="lez2_t7fb"/>`,
		"fallback": "fluent:folder-open-arrow-right-24-light",
	});
}

export default Component;
