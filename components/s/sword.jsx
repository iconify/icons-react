import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e5fot2b8w.css';
import '../../css/e/ep-2zachu.css';
import '../../css/f/f-bp2hbkn.css';
import '../../css/o/opkjgccpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e5fot2b8w"/><path class="ep-2zachu"/><path class="f-bp2hbkn"/><path class="opkjgccpe"/></g>`,
		"fallback": "kineticons:sword",
	});
}

export default Component;
