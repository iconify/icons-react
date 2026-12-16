import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rjbkziboi.css';

const viewBox = {"width":2176,"height":831,"left":40};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rjbkziboi"/>`,
		"fallback": "thesvg-color:spacexai-dark",
	});
}

export default Component;
