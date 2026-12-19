import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/ws2w_sbde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ws2w_sbde"/>`,
		"fallback": "qingicon:arrow-corner-right-up",
	});
}

export default Component;
