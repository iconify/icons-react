import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qvc8wigdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qvc8wigdc"/>`,
		"fallback": "kineticons:circle",
	});
}

export default Component;
