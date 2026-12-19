import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r8-k73f0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r8-k73f0b"/>`,
		"fallback": "qingicon:3-circles-network",
	});
}

export default Component;
