import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ys26hdwfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ys26hdwfx"/>`,
		"fallback": "qingicon:square-chart-column",
	});
}

export default Component;
