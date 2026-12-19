import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u-r1uywqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u-r1uywqu"/>`,
		"fallback": "qingicon:3-circles-connect-5",
	});
}

export default Component;
