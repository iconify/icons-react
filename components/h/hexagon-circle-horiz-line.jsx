import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m83vwgbei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m83vwgbei"/>`,
		"fallback": "qingicon:hexagon-circle-horiz-line",
	});
}

export default Component;
