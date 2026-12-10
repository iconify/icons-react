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
		"content": `<style>.gwtsi-4mx {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m0 1.999a.5.5 0 0 0-.5.5V17h-2.505a.5.5 0 0 0 0 1h2.506v2.504a.5.5 0 0 0 1 0V18h2.496a.5.5 0 0 0 0-1H18v-2.501a.5.5 0 0 0-.5-.5M14.25 3a2.25 2.25 0 0 1 2.25 2.25v5.826a6.5 6.5 0 0 0-1.5.422V10H9v4h3.024a6.5 6.5 0 0 0-.71 1.5H9v3.25c0 .414.336.75.75.75h1.565a6.4 6.4 0 0 0 .71 1.5H9.75a2.25 2.25 0 0 1-2.25-2.25V5.25A2.25 2.25 0 0 1 9.75 3zm-4.5 1.5a.75.75 0 0 0-.75.75V8.5h6V5.25a.75.75 0 0 0-.75-.75z");
}
</style><path class="gwtsi-4mx"/>`,
		"fallback": "fluent:table-column-add-24-regular",
	});
}

export default Component;
