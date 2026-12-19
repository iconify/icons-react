import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rlh9iab3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rlh9iab3h"/>`,
		"fallback": "fmicon:security-outline",
	});
}

export default Component;
