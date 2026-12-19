import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i-vu2ddms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i-vu2ddms"/>`,
		"fallback": "qingicon:traffic-sign-u-turn",
	});
}

export default Component;
