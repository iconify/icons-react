import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m1279mqav.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m1279mqav"/>`,
		"fallback": "pinhead:pixel-6",
	});
}

export default Component;
