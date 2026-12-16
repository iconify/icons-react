import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iyb5aabnf.css';
import '../../css/d/d3q715bqr.css';
import '../../css/b/bmn6hlbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iyb5aabnf"/><path class="d3q715bqr wm-a"/><path class="bmn6hlbkz"/></g>`,
		"fallback": "withicons:avatar-monster-fluffy",
	});
}

export default Component;
