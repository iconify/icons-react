import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mhw0vlbsh.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mhw0vlbsh"/>`,
		"fallback": "pullo:bookmark-simple-minus-fill",
	});
}

export default Component;
