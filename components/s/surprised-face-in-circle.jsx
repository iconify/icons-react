import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iz2da2z4b.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iz2da2z4b"/>`,
		"fallback": "pinhead:surprised-face-in-circle",
	});
}

export default Component;
