import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f8vns12sy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f8vns12sy wm-k"/>`,
		"fallback": "withicons:fence-gloss",
	});
}

export default Component;
