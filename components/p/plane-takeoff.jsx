import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oemgx0y9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oemgx0y9e"/>`,
		"fallback": "hugeicons:plane-takeoff",
	});
}

export default Component;
