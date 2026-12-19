import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/red0rxbee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="red0rxbee"/>`,
		"fallback": "fmicon:language-square-bold",
	});
}

export default Component;
