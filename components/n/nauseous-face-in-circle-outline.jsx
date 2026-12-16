import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a2i29tl_i.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a2i29tl_i"/>`,
		"fallback": "pinhead:nauseous-face-in-circle-outline",
	});
}

export default Component;
