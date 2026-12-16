import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y8kej1bzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y8kej1bzf"/>`,
		"fallback": "meteor-icons:moon",
	});
}

export default Component;
