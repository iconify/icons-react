import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/isq6h3bvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="isq6h3bvn"/>`,
		"fallback": "withicons:postcard-gloss",
	});
}

export default Component;
