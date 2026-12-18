import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rfg9psbtb.css';
import '../../css/q/qjj2t6poe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rfg9psbtb"/><path class="qjj2t6poe"/>`,
		"fallback": "pikaicons:graph-trend-line-upward-duo-stroke",
	});
}

export default Component;
