import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipihq8bif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ipihq8bif"/>`,
		"fallback": "qingicon:arrow-corner-left-down",
	});
}

export default Component;
