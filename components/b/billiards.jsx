import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/en8l1pexz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="en8l1pexz"/>`,
		"fallback": "qingicon:billiards",
	});
}

export default Component;
