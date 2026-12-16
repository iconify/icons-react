import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y_9hn1h9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k y_9hn1h9u"/>`,
		"fallback": "withicons:cable-car-gloss",
	});
}

export default Component;
