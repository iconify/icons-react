import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nkbe0hbjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nkbe0hbjr wm-k"/>`,
		"fallback": "withicons:clover-gloss",
	});
}

export default Component;
