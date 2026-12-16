import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/frl2br7hd.css';
import '../../css/w/w71-0acnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="frl2br7hd"/><path class="w71-0acnq wm-k"/></g>`,
		"fallback": "withicons-retro:circle-dashed",
	});
}

export default Component;
