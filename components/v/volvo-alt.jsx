import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uvx0neyoe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uvx0neyoe"/>`,
		"fallback": "cbi:volvo-alt",
	});
}

export default Component;
