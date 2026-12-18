import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uiunbug3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uiunbug3y"/>`,
		"fallback": "pikaicons:chevron-big-down-solid",
	});
}

export default Component;
