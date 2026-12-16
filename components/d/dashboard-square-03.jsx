import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/ts5ah5bbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ts5ah5bbh"/>`,
		"fallback": "hugeicons:dashboard-square-03",
	});
}

export default Component;
