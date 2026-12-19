import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uh60i0byu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uh60i0byu"/>`,
		"fallback": "qingicon:square-chevron-triangle-right",
	});
}

export default Component;
