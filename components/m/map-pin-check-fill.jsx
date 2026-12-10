import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ewot35l-g.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ewot35l-g"/>`,
		"fallback": "pullo:map-pin-check-fill",
	});
}

export default Component;
