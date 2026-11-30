import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yrppucb4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yrppucb4p"/>`,
		"fallback": "kineticons:visx-logo",
	});
}

export default Component;
