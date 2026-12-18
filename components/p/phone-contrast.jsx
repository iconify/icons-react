import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yf_5hkprd.css';
import '../../css/y/ydmtvjnyw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yf_5hkprd"/><path class="ydmtvjnyw"/>`,
		"fallback": "pikaicons:phone-contrast",
	});
}

export default Component;
