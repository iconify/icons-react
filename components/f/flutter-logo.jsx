import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ccu6w1bme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ccu6w1bme"/>`,
		"fallback": "kineticons:flutter-logo",
	});
}

export default Component;
