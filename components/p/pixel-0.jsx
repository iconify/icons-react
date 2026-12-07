import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vbg3y6t9k.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vbg3y6t9k"/>`,
		"fallback": "pinhead:pixel-0",
	});
}

export default Component;
