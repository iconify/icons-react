import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w3236ussi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w3236ussi wm-k"/>`,
		"fallback": "withicons:keyboard-off-gloss",
	});
}

export default Component;
