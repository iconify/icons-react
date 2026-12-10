import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.gqp_z7beb {
  fill: currentColor;
  d: path("M11.5 7a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m1.854 2.646a.5.5 0 0 0-.707 0L11.5 10.793l-1.146-1.147a.5.5 0 1 0-.708.707l1.147 1.147l-1.147 1.146a.5.5 0 1 0 .707.707l1.147-1.146l1.146 1.146a.5.5 0 1 0 .707-.707L12.208 11.5l1.146-1.146a.5.5 0 0 0 0-.708M5.5 8a.5.5 0 0 1 0 1H3.42A5.02 5.02 0 0 0 6 11.58q.01.578.133 1.123A6 6 0 0 1 3 10.317V11.5a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 .5-.5zm2.499-7A6 6 0 0 1 13 3.682V2.5a.5.5 0 0 1 1 0v3a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1 0-1h2.08a5 5 0 0 0-9.38.597a.55.55 0 0 1-.515.403c-.314 0-.554-.283-.472-.586A6 6 0 0 1 7.999 1");
}
</style><path class="gqp_z7beb"/>`,
		"fallback": "fluent:arrow-sync-horizontal-dismiss-16-regular",
	});
}

export default Component;
