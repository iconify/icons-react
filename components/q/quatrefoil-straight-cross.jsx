import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mj8m5jkfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mj8m5jkfb"/>`,
		"fallback": "qingicon:quatrefoil-straight-cross",
	});
}

export default Component;
