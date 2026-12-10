import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mmqy3f1xk.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mmqy3f1xk"/>`,
		"fallback": "pullo:map-pin-star-bold",
	});
}

export default Component;
