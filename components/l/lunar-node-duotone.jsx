import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yr1npjb-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary yr1npjb-l"/>`,
		"fallback": "iconaut:lunar-node-duotone",
	});
}

export default Component;
