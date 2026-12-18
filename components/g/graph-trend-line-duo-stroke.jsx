import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rfg9psbtb.css';
import '../../css/y/ysycwcddc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rfg9psbtb"/><path class="ysycwcddc"/>`,
		"fallback": "pikaicons:graph-trend-line-duo-stroke",
	});
}

export default Component;
