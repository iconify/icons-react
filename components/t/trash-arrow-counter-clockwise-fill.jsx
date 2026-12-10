import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x_v43ebit.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x_v43ebit"/>`,
		"fallback": "pullo:trash-arrow-counter-clockwise-fill",
	});
}

export default Component;
