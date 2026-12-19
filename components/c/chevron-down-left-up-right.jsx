import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e968vnblr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e968vnblr"/>`,
		"fallback": "qingicon:chevron-down-left-up-right",
	});
}

export default Component;
