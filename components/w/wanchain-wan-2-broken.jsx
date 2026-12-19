import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g-qkx9bbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g-qkx9bbe"/>`,
		"fallback": "fmicon:wanchain-wan-2-broken",
	});
}

export default Component;
