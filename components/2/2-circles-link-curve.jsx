import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oris8_zmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oris8_zmb"/>`,
		"fallback": "qingicon:2-circles-link-curve",
	});
}

export default Component;
