import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rjnb0dbsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rjnb0dbsy"/>`,
		"fallback": "meteor-icons:plane",
	});
}

export default Component;
