import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w378eg0xs.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w378eg0xs"/>`,
		"fallback": "selfhst:audicle",
	});
}

export default Component;
