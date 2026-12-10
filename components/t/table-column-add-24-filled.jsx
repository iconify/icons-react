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
		"content": `<style>.oqnqhab4o {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m0 1.999a.5.5 0 0 0-.5.5V17h-2.505a.5.5 0 0 0 0 1h2.506v2.504a.5.5 0 0 0 1 0V18h2.496a.5.5 0 0 0 0-1H18v-2.501a.5.5 0 0 0-.5-.5M11.176 16a6.47 6.47 0 0 0 .849 5H10c-1.105 0-2-1.007-2-2.25V16zM16 11.176a6.5 6.5 0 0 0-4.267 3.324H8v-5h8zM14 3c1.105 0 2 1.007 2 2.25V8H8V5.25C8 4.007 8.895 3 10 3z");
}
</style><path class="oqnqhab4o"/>`,
		"fallback": "fluent:table-column-add-24-filled",
	});
}

export default Component;
