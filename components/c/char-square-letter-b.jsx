import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/elya5s0fb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="elya5s0fb"/>`,
		"fallback": "qingicon:char-square-letter-b",
	});
}

export default Component;
