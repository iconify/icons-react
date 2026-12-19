import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a4i9k3b0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a4i9k3b0c"/>`,
		"fallback": "fmicon:tick-square-bold",
	});
}

export default Component;
