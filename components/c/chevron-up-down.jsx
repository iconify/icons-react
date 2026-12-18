import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ei6_kob8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ei6_kob8e"/>`,
		"fallback": "nodo:chevron-up-down",
	});
}

export default Component;
