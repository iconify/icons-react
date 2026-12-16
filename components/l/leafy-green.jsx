import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e-qu1kb5a.css';
import '../../css/f/f6axr4b9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e-qu1kb5a"/><path class="f6axr4b9i wm-a"/></g>`,
		"fallback": "withicons:leafy-green",
	});
}

export default Component;
