import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r15ikvmdw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r15ikvmdw"/>`,
		"fallback": "fmicon:frame-bold",
	});
}

export default Component;
