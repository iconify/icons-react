import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n0-nh89-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n0-nh89-i"/>`,
		"fallback": "qingicon:diamonds",
	});
}

export default Component;
