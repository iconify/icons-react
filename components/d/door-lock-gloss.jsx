import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jr81f9bzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jr81f9bzz"/>`,
		"fallback": "withicons:door-lock-gloss",
	});
}

export default Component;
