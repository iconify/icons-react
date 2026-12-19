import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w9g1x3btm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w9g1x3btm"/>`,
		"fallback": "qingicon:announcement",
	});
}

export default Component;
