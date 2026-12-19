import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tmq0xv8un.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tmq0xv8un"/>`,
		"fallback": "qingicon:square-check-big",
	});
}

export default Component;
