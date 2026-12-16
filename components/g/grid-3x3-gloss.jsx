import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y0e3z5bxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y0e3z5bxu"/>`,
		"fallback": "withicons:grid-3x3-gloss",
	});
}

export default Component;
