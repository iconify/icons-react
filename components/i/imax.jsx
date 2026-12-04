import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv45f6bor.css';

const viewBox = {"width":500,"height":94.727};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nv45f6bor"/>`,
		"fallback": "thesvg-color:imax",
	});
}

export default Component;
