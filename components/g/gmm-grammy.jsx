import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in-e4h-er.css';

const viewBox = {"width":458,"height":218};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="in-e4h-er"/>`,
		"fallback": "thesvg-color:gmm-grammy",
	});
}

export default Component;
