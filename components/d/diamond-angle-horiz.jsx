import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qju2h7b5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qju2h7b5l"/>`,
		"fallback": "qingicon:diamond-angle-horiz",
	});
}

export default Component;
