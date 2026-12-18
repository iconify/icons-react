import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_o7lpb1o.css';
import '../../css/c/clsz8j5oe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_o7lpb1o"/><path class="clsz8j5oe"/>`,
		"fallback": "pikaicons:link-slant-duo-stroke",
	});
}

export default Component;
