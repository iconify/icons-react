import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/po6uwvt5n.css';
import '../../css/x/xz5hatb8z.css';
import '../../css/a/a5wd3nb7u.css';
import '../../css/f/fidb1pjvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="po6uwvt5n"/><path class="xz5hatb8z"/><path class="a5wd3nb7u"/><path class="fidb1pjvk"/></g>`,
		"fallback": "kubai-line:carousel-vertical",
	});
}

export default Component;
