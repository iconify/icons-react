import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w59bz74sq.css';
import '../../css/m/mr7oivb1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w59bz74sq wm-k"/><path class="mr7oivb1q wm-a"/></g>`,
		"fallback": "withicons:lamp-ceiling-solid",
	});
}

export default Component;
