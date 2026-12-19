import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eeyyupbyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eeyyupbyf"/>`,
		"fallback": "fmicon:home-trend-up-bold",
	});
}

export default Component;
