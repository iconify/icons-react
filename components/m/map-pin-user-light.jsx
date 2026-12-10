import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u3xwm3-pw.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u3xwm3-pw"/>`,
		"fallback": "pullo:map-pin-user-light",
	});
}

export default Component;
