import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qcrsp0bxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qcrsp0bxc"/>`,
		"fallback": "qingicon:flip-horiz",
	});
}

export default Component;
