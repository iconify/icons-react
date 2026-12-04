import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uy8z9z-fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uy8z9z-fz"/>`,
		"fallback": "thesvg:diesel",
	});
}

export default Component;
