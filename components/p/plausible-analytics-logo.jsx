import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jix6z4s7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jix6z4s7e"/>`,
		"fallback": "kineticons:plausible-analytics-logo",
	});
}

export default Component;
