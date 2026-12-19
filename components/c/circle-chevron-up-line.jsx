import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ae4_2mn1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ae4_2mn1h"/>`,
		"fallback": "qingicon:circle-chevron-up-line",
	});
}

export default Component;
