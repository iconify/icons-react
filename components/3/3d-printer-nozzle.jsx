import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wea9ozbzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wea9ozbzv"/>`,
		"fallback": "cbi:3d-printer-nozzle",
	});
}

export default Component;
