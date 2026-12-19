import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/slcuu8bfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="slcuu8bfh"/>`,
		"fallback": "qingicon:align-horiz-distribute-end",
	});
}

export default Component;
