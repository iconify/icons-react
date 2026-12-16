import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rjayicb6h.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rjayicb6h"/>`,
		"fallback": "pinhead:neutral-face-in-circle",
	});
}

export default Component;
