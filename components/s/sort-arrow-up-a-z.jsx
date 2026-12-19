import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nq8z--qes.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nq8z--qes"/>`,
		"fallback": "qingicon:sort-arrow-up-a-z",
	});
}

export default Component;
