import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e7no5l8rr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e7no5l8rr"/>`,
		"fallback": "qingicon:home-roof-smile",
	});
}

export default Component;
