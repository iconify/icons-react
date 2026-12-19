import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y68mqtx-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y68mqtx-l"/>`,
		"fallback": "qingicon:arrow-corner-u-up-right",
	});
}

export default Component;
