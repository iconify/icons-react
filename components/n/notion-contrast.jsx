import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yu8bmt75o.css';
import '../../css/l/lktufvb-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yu8bmt75o"/><path class="lktufvb-h"/>`,
		"fallback": "pikaicons:notion-contrast",
	});
}

export default Component;
