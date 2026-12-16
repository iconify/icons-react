import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ztwxz2bas.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ztwxz2bas"/>`,
		"fallback": "pinhead:smiling-face-with-eyeglasses-in-circle-outline",
	});
}

export default Component;
