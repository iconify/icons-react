import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vdzc4vy2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vdzc4vy2u"/>`,
		"fallback": "qingicon:quatrefoil-straight-cross-vert",
	});
}

export default Component;
