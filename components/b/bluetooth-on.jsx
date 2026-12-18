import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kcfb-z5mi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kcfb-z5mi"/>`,
		"fallback": "pikaicons:bluetooth-on",
	});
}

export default Component;
