import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jaoahgb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jaoahgb8i"/>`,
		"fallback": "fmicon:keyboard-bold",
	});
}

export default Component;
