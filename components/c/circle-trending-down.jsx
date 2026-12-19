import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p0p84abef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p0p84abef"/>`,
		"fallback": "qingicon:circle-trending-down",
	});
}

export default Component;
